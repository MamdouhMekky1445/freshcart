import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { finalize, catchError } from 'rxjs/operators';
import { forkJoin, of } from 'rxjs';

import { Wishlistservices } from '../../../services/wishlist/wishlistservices';
import { Cartservices } from '../../../services/cart/cartservices';
import {
  RowishListGetAllResponseot,
  wihListData,
} from '../../../interfaces/wishlist';

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.scss',
})
export class Wishlist implements OnInit {
  isLoding = false;
  wishlist: wihListData[] = [];
  totalSaved = 0;

  constructor(
    private _Wishlist: Wishlistservices,
    private _Cart: Cartservices,
    private _Toast: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadWishlist();
  }

  private loadWishlist(): void {
    this.isLoding = true;

    this._Wishlist
      .getWishlist() // Observable<RowishListGetAllResponseot>
      .pipe(finalize(() => (this.isLoding = false)))
      .subscribe({
        next: (res: RowishListGetAllResponseot) => {
          this.wishlist = res?.data ?? [];
          this.totalSaved = res?.count ?? this.wishlist.length;
        },
      });
  }

  removeFromWishlist(id: string): void {
    this._Wishlist.removeFromWishlist(id).subscribe({
      next: () => {
        this.wishlist = this.wishlist.filter((p) => p._id !== id);
        this.totalSaved = this.wishlist.length;
        this._Toast.info('Removed from wishlist', '', {
          timeOut: 2500,
          extendedTimeOut: 1000,
          progressBar: true,
          closeButton: true,
        });
      },
      error: (err) =>
        this._Toast.error(err?.error?.message || 'Failed to remove', '', {
          timeOut: 3000,
          extendedTimeOut: 1000,
          progressBar: true,
          closeButton: true,
        }),
    });
  }

  // Add to Cart -> then remove from wishlist on success
  addToCart(id: string): void {
    this._Cart.addToCart(id).subscribe({
      next: (res) => {
        this._Toast.success(res?.message || 'Added to cart', '', {
          timeOut: 3000,
          extendedTimeOut: 1000,
          progressBar: true,
          closeButton: true,
        });
        this.removeFromWishlist(id); // only after success
        this._Cart.cartNo.next(res.numOfCartItems);
      },
      error: (err) =>
        this._Toast.error(err?.error?.message || 'Failed to add to cart', '', {
          timeOut: 3000,
          extendedTimeOut: 1000,
          progressBar: true,
          closeButton: true,
        }),
    });
  }

  // Optional: clear all (continues even if some deletions fail)
  clearWishlist(): void {
    if (!this.wishlist.length) return;

    const deletions$ = this.wishlist.map((p) =>
      this._Wishlist.removeFromWishlist(p._id).pipe(catchError(() => of(null)))
    );

    forkJoin(deletions$).subscribe({
      next: () => {
        this.wishlist = [];
        this.totalSaved = 0;
        this._Toast.info('Wishlist cleared', '', {
          timeOut: 2500,
          extendedTimeOut: 1000,
          progressBar: true,
          closeButton: true,
        });
      },
      error: () => {
        // Should rarely happen because we swallow individual errors above
        this._Toast.error('Some items could not be cleared', '', {
          timeOut: 3000,
          extendedTimeOut: 1000,
          progressBar: true,
          closeButton: true,
        });
      },
    });
  }

  // trackBy for @for
  trackById = (_: number, item: wihListData) => item._id;
}
