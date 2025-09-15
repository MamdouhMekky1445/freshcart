import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { isPlatformBrowser } from '@angular/common';

import { Orderservices } from '../../services/order/orderservices';
import { Cartservices } from '../../services/cart/cartservices';
import { ShippingAddress } from '../../interfaces/order';

@Component({
  selector: 'app-shippingaddress',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './shippingaddress.html',
  styleUrl: './shippingaddress.scss',
})
export class Shippingaddress implements OnInit {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  isSubmitting = false;
  payingMode: 'cash' | 'card' | null = null;
  cartId: string | null = null;

  shippingAddressForm: FormGroup = new FormGroup({
    details: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5)],
    }),
    city: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    phone: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^01[0-2,5][0-9]{8}$/),
      ],
    }),
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private ordersSvc: Orderservices,
    private cartSvc: Cartservices
  ) {}

  ngOnInit(): void {
    // Prefer cart id from state / query params
    const stateId = (history.state?.cartId as string) || null;
    const queryId = this.route.snapshot.queryParamMap.get('cartId');
    this.cartId = stateId || queryId;

    // Fallback: read current cart (browser only + has token)
    if (!this.cartId && this.isBrowser && localStorage.getItem('userToken')) {
      this.cartSvc.getUserCart().subscribe({
        next: (res) => {
          this.cartId = (res as any)?.cartId ?? res?.data?._id ?? null;
          if (!this.cartId) this.toastr.warning('No active cart found.');
        },
        error: () => this.toastr.error('Could not load cart information'),
      });
    }
  }

  get f() {
    return this.shippingAddressForm.controls as {
      details: FormControl<string>;
      city: FormControl<string>;
      phone: FormControl<string>;
    };
  }

  private buildAddress(): ShippingAddress {
    return {
      details: this.f.details.value.trim(),
      city: this.f.city.value.trim(),
      phone: this.f.phone.value,
    };
  }

  /** Pay cash flow */
  payCash() {
    if (this.shippingAddressForm.invalid || !this.cartId) {
      this.shippingAddressForm.markAllAsTouched();
      if (!this.cartId) this.toastr.error('No active cart found.');
      return;
    }

    this.payingMode = 'cash';
    this.isSubmitting = true;

    const addr = this.buildAddress();
    this.ordersSvc.createCashOrder(this.cartId, addr).subscribe({
      next: (res) => {
        // capture and remember user id for /allorders page
        const userId =
          (res as any)?.data?.user?._id ?? (res as any)?.data?.user ?? '';
        if (userId && (this.ordersSvc as any).rememberUserId) {
          this.ordersSvc.rememberUserId(userId);
        }

        this.isSubmitting = false;
        this.toastr.success('Order placed successfully!');
        this.cartSvc.cartNo.next(0);
        // No param needed; Orders page will use remembered user id
        this.router.navigate(['/allorders']);
      },
      error: (err) => {
        this.isSubmitting = false;
        if (err?.status === 401)
          this.toastr.error('Please log in to place an order.');
        else
          this.toastr.error(err?.error?.message || 'Failed to create order.');
      },
    });
  }

  /** Pay with credit card (Stripe) */
  payByCard() {
    if (this.shippingAddressForm.invalid || !this.cartId) {
      this.shippingAddressForm.markAllAsTouched();
      if (!this.cartId) this.toastr.error('No active cart found.');
      return;
    }

    this.payingMode = 'card';
    this.isSubmitting = true;

    const addr = this.buildAddress();
    this.ordersSvc.createCreditOrder(this.cartId, addr).subscribe({
      next: (res: any) => {
        this.isSubmitting = false;

        // The API returns: { status: 'success', session: { url, success_url, cancel_url } }
        const url =
          res?.session?.url ??
          res?.data?.session?.url ??
          res?.url ??
          null;

        if (url && this.isBrowser) {
          // Redirect user to Stripe checkout
          window.location.href = url;
        } else {
          // Fallback: go to allorders anyway
          this.toastr.info('Redirecting to orders…');
          this.router.navigate(['/allorders']);
        }
      },
      error: () => {
        this.isSubmitting = false;
        // On failure also go to allorders (as per your requirement)
        this.toastr.error('Could not start checkout session.');
        this.router.navigate(['/allorders']);
      },
    });
  }
}
