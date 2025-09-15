// orderservices.ts
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  filter,
  switchMap,
  take,
  tap,
} from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../../environment/environment';
import { OrederResponse, ShippingAddress } from '../../interfaces/order';
import { allOrdersRes } from '../../interfaces/allOrders';
import { CreditRes } from '../../interfaces/creditPay';

@Injectable({ providedIn: 'root' })
export class Orderservices {
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly USER_ID_KEY = 'orders:lastUserId';

  /** Emits the most recently known user id (from create order/login/etc). */
  readonly userId$ = new BehaviorSubject<string>('');

  constructor(private _HttpClient: HttpClient) {
    // Restore from storage on the client (safe w/ SSR guard)
    if (this.isBrowser) {
      const cached = localStorage.getItem(this.USER_ID_KEY);
      if (cached) this.userId$.next(cached);
    }
  }

  private token(): string {
    if (!this.isBrowser) return '';
    return localStorage.getItem('userToken') ?? '';
  }

  /** Persist user id in memory + localStorage (browser only). */
  public rememberUserId(id: string | null | undefined) {
    if (!id) return;
    this.userId$.next(id);
    if (this.isBrowser) localStorage.setItem(this.USER_ID_KEY, id);
  }

  /** Create order and *capture user id* from the API response. [cash] */
  createCashOrder(
    cartId: string,
    address: ShippingAddress
  ): Observable<OrederResponse> {
    return this._HttpClient
      .post<OrederResponse>(
        `${environment.baseUrl}api/v1/orders/${cartId}`,
        { shippingAddress: address },
        { headers: { token: this.token() } }
      )
      .pipe(
        tap((res) => {
          // API sometimes returns user as an object, sometimes as a string id.
          const id =
            (res as any)?.data?.user?._id ?? (res as any)?.data?.user ?? null;
          this.rememberUserId(id);
        })
      );
  }

  /** Create order and *capture user id* from the API response. [Credit] */
  createCreditOrder(
    cartId: string,
    address: ShippingAddress
  ): Observable<CreditRes> {
    return this._HttpClient
      .post<CreditRes>(
        `${environment.baseUrl}api/v1/orders/checkout-session/${cartId}?url=${environment.domain}`,
        { shippingAddress: address },
        { headers: { token: this.token() } }
      )
      .pipe(
        tap((res) => {
          // API sometimes returns user as an object, sometimes as a string id.
          const id =
            (res as any)?.data?.user?._id ?? (res as any)?.data?.user ?? null;
          this.rememberUserId(id);
        })
      );
  }

  /**
   * Get orders for a user. If userId is omitted, it will use the last
   * user id captured from createCashOrder() (or from localStorage).
   */
  getUserOrders(userId?: string): Observable<allOrdersRes> {
    const id =
      userId ||
      this.userId$.value ||
      (this.isBrowser ? localStorage.getItem(this.USER_ID_KEY) ?? '' : '');

    if (!id) {
      // Emit an empty list the same shape as your interface
      return this._HttpClient.get<allOrdersRes>(
        // this will still 404 if the backend requires an id;
        // alternatively: return of([] as unknown as allOrdersRes)
        `${environment.baseUrl}api/v1/orders/user/` // <- invalid call if no id
      );
    }

    return this._HttpClient.get<allOrdersRes>(
      `${environment.baseUrl}api/v1/orders/user/${id}`,
      { headers: { token: this.token() } }
    );
  }

  /**
   * Convenience: wait until we *have* a stored user id, then call the API.
   * Useful if you call this immediately after createCashOrder without
   * passing the id around.
   */
  getUserOrdersFromLast(): Observable<allOrdersRes> {
    return this.userId$.pipe(
      filter(Boolean),
      take(1),
      switchMap((id) =>
        this._HttpClient.get<allOrdersRes>(
          `${environment.baseUrl}api/v1/orders/user/${id}`,
          { headers: { token: this.token() } }
        )
      )
    );
  }
}
