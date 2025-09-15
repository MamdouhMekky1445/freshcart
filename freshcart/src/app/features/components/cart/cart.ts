import { Component, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cartservices } from '../../services/cart/cartservices';
import { CartDetails } from '../../interfaces/cartDetails';

@Component({
  selector: 'app-cart',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart implements OnInit {
  isLoding = false;
  cartData: CartDetails | null = null;

  constructor(
    private _Cartservices: Cartservices,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Only load cart if logged in
    if (typeof window !== 'undefined' && localStorage.getItem('userToken')) {
      this.getUserCart();
    } else {
      // optional: show a friendly note
      this.toastr.info('Please log in to view your cart.');
    }
  }

  getUserCart() {
    this.isLoding = true;
    this._Cartservices.getUserCart().subscribe({
      next: (res) => {
        this.cartData = res.data;
        this.isLoding = false;
      },
      error: (err) => {
        this.isLoding = false;
        if (err?.status === 401) {
          this.toastr.error(
            'You are not logged in. Please log in to get access.'
          );
          // optional: redirect to login with returnUrl
          // this.router.navigate(['/login'], { queryParams: { returnUrl: '/cart' }});
        } else {
          this.toastr.error('Failed to load cart');
        }
      },
    });
  }

  updateProductCartQuantity(productId: string, count: number) {
    this._Cartservices
      .updateProductCartQuantity(productId, String(count))
      .subscribe({
        next: (res) => {
          this.cartData = res.data;
          this.toastr.success('Quantity updated');
        },
        error: (err) => {
          if (err?.status === 401) this.toastr.error('Please log in.');
          else this.toastr.error('Could not update quantity');
        },
      });
  }

  removeProductCart(productId: string, title?: string) {
    this._Cartservices.removeProductCart(productId).subscribe({
      next: (res) => {
        this.cartData = res.data;
        this._Cartservices.cartNo.next(res.numOfCartItems);
        this.toastr.success(`Item removed successfully from cart`);
      },
      error: (err) => {
        if (err?.status === 401) this.toastr.error('Please log in.');
        else this.toastr.error('Could not remove item');
      },
    });
  }

  clearCart(): void {
    if (!this.cartData?.products?.length) return;

    // (Replace with SweetAlert custom confirm if you want fancy UI)
    if (!confirm('Clear your entire cart?')) return;

    this._Cartservices.clearUserCart().subscribe({
      next: (res) => {
        this.cartData = res.data;
        this.toastr.success('Cart cleared');
      },
      error: (err) => {
        if (err?.status === 401) this.toastr.error('Please log in.');
        else this.toastr.error('Could not clear cart');
      },
    });
  }
}
