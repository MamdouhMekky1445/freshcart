import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RowishListGetAllResponseot } from '../../interfaces/wishlist';
import { environment } from '../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class Wishlistservices {
  constructor(private _HttpClient: HttpClient) {}

  // simple helper; won’t crash on SSR
  private getToken(): string {
    try { return localStorage.getItem('userToken') ?? ''; } catch { return ''; }
  }

  getWishlist(): Observable<RowishListGetAllResponseot> {
    return this._HttpClient.get<RowishListGetAllResponseot>(
      `${environment.baseUrl}api/v1/wishlist`,
      { headers: { token: this.getToken() } }
    );
  }

  addToWishlist(productId: string): Observable<RowishListGetAllResponseot> {
    return this._HttpClient.post<RowishListGetAllResponseot>(
      `${environment.baseUrl}api/v1/wishlist`,
      { productId },
      { headers: { token: this.getToken() } }
    );
  }

  removeFromWishlist(productId: string): Observable<RowishListGetAllResponseot> {
    return this._HttpClient.delete<RowishListGetAllResponseot>(
      `${environment.baseUrl}api/v1/wishlist/${productId}`,
      { headers: { token: this.getToken() } }
    );
  }
}
