// cartservices.ts
import { HttpClient } from '@angular/common/http';
import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../../environment/environment';
import { BehaviorSubject, Observable, catchError, of, tap } from 'rxjs';
import { CartResponse } from '../../interfaces/cart';
import { CartDetalisResponse } from '../../interfaces/cartDetails';

@Injectable({ providedIn: 'root' })
export class Cartservices {
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  cartNo: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  

  constructor(private _HttpClient: HttpClient) {
    // Only try to fetch the cart count if we're in the browser AND have a token
    if (this.hasToken()) {
      this.getUserCart()
        .pipe(
          tap((res) => this.cartNo.next(res.numOfCartItems)),
          catchError(() => {
            this.cartNo.next(0);
            return of(null);
          })
        )
        .subscribe();
    }
  }

  private token(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('userToken');
  }

  private hasToken(): boolean {
    const t = this.token();
    return !!t && t.trim().length > 0;
  }

  /** Attach auth header only when token exists */
  private withAuth(): { headers?: { token: string } } {
    const t = this.token();
    return t ? { headers: { token: t } } : {};
  }

  addToCart(productId: string): Observable<CartResponse> {
    return this._HttpClient.post<CartResponse>(
      `${environment.baseUrl}api/v1/cart`,
      { productId },
      this.withAuth()
    );
  }

  getUserCart(): Observable<CartDetalisResponse> {
    return this._HttpClient.get<CartDetalisResponse>(
      `${environment.baseUrl}api/v1/cart`,
      this.withAuth()
    );
  }

  updateProductCartQuantity(
    productId: string,
    count: string
  ): Observable<CartDetalisResponse> {
    return this._HttpClient.put<CartDetalisResponse>(
      `${environment.baseUrl}api/v1/cart/${productId}`,
      { count },
      this.withAuth()
    );
  }

  removeProductCart(productId: string): Observable<CartDetalisResponse> {
    return this._HttpClient.delete<CartDetalisResponse>(
      `${environment.baseUrl}api/v1/cart/${productId}`,
      this.withAuth()
    );
  }

  clearUserCart(): Observable<any> {
    return this._HttpClient.delete<any>(
      `${environment.baseUrl}api/v1/cart`,
      this.withAuth()
    );
  }
}
