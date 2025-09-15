import { Component, Input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { Product } from '../../../features/interfaces/product';
import { Cartservices } from '../../../features/services/cart/cartservices';
import { Wishlistservices } from '../../../features/services/wishlist/wishlistservices';
import { RowishListGetAllResponseot } from '../../../features/interfaces/wishlist'; // adjust path

@Component({
  selector: 'app-productcard',
  imports: [RouterLink],
  templateUrl: './productcard.html',
  styleUrl: './productcard.scss',
})
export class Productcard implements OnInit {
  @Input() product!: Product;
  isWished = false;

  constructor(
    private _Cartservices: Cartservices,
    private _Toastr: ToastrService,
    private _Wishlist: Wishlistservices
  ) {}

  ngOnInit(): void {
    // Check if this product is already in the wishlist
    this._Wishlist.getWishlist().subscribe({
      next: (res: RowishListGetAllResponseot) => {
        // res.data is wihListData[] -> check by id
        this.isWished = (res?.data ?? []).some(
          (p) => p._id === this.product._id
        );
      },
      error: () => (this.isWished = false),
    });
  }

  addToCart(productId: string) {
    this._Cartservices.addToCart(productId).subscribe({
      next: (res) => {this._Toastr.success(res?.message || 'Added to cart')
        this._Cartservices.cartNo.next(res.numOfCartItems);
      },
      error: (err) =>
        this._Toastr.error(err?.error?.message || 'Failed to add to cart'),
    });
  }

  toggleWishlist(id: string, evt?: Event) {
    evt?.stopPropagation();

    if (this.isWished) {
      this._Wishlist.removeFromWishlist(id).subscribe({
        next: () => {
          this.isWished = false;
          this._Toastr.info('Removed from wishlist');
        },
        error: (err) =>
          this._Toastr.error(err?.error?.message || 'Failed to remove'),
      });
    } else {
      this._Wishlist.addToWishlist(id).subscribe({
        next: () => {
          this.isWished = true;
          this._Toastr.success('Added to wishlist');
        },
        error: (err) =>
          this._Toastr.error(err?.error?.message || 'Failed to add'),
      });
    }
  }
}
