// orders.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe, DecimalPipe, SlicePipe, NgClass } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

import { Orderservices } from '../../services/order/orderservices';
import { Cartservices } from '../../services/cart/cartservices';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [DatePipe, DecimalPipe, SlicePipe, NgClass, RouterLink],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class OrdersComponent implements OnInit {
  isLoading = false;
  orders: any[] = [];

  constructor(
    private ordersSvc: Orderservices,
    private route: ActivatedRoute,
    private toast: ToastrService,
    private cartSvc: Cartservices
  ) {}

  ngOnInit(): void {
    // 1) Try the :userId route param first
    const userIdFromUrl = this.route.snapshot.paramMap.get('userId');
    if (userIdFromUrl) {
      this.fetchOrders(userIdFromUrl);
      return;
    }

    // 2) Fallback: use the id remembered by the service (set on create order)
    this.ordersSvc.userId$.subscribe((id) => {
      if (!id) return;
      this.fetchOrders(id);
    });
  }

  private fetchOrders(userId: string) {
    this.isLoading = true;
    this.ordersSvc.getUserOrders(userId).subscribe({
      next: (res) => {
        // Endpoint returns an array directly
        this.orders = Array.isArray(res)
          ? (res as any)
          : (res as any)?.data ?? [];
        this.cartSvc.cartNo.next(0); // cart is empty after order
        this.isLoading = false;

        if (!this.orders.length) {
          this.toast.info('No orders found for this user yet.');
        }
      },
      error: () => {
        this.isLoading = false;
        this.toast.error('Could not load orders.');
      },
    });
  }

  // Helpers for template
  itemsCount(o: any) {
    return (
      o?.cartItems?.reduce((s: number, it: any) => s + (it?.count ?? 0), 0) ?? 0
    );
  }
  lineTotal(it: any) {
    return (it?.count ?? 0) * (it?.price ?? 0);
  }
  orderSubtotal(o: any) {
    return (
      o?.cartItems?.reduce((s: number, it: any) => s + this.lineTotal(it), 0) ??
      0
    );
  }
  badgeClass(kind: 'paid' | 'delivered', ok: boolean) {
    if (kind === 'paid')
      return ok
        ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
        : 'bg-amber-100 text-amber-700 border border-amber-200';
    return ok
      ? 'bg-blue-100 text-blue-700 border border-blue-200'
      : 'bg-zinc-100 text-zinc-700 border border-zinc-200';
  }
}
