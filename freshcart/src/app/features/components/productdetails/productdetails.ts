import { Component, Input, OnInit } from '@angular/core';
import { Product } from '../../interfaces/product';
import { ProductService } from '../../services/product/product-service';
import { finalize } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { OnsalePipe } from '../../../shared/pipes/onsale/onsale-pipe';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Cartservices } from '../../services/cart/cartservices';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-productdetails',
  imports: [CurrencyPipe, OnsalePipe, CarouselModule],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.scss',
})
export class Productdetails implements OnInit {
  productslider: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    autoplay: true,
    autoplayHoverPause: true,
    autoplayTimeout: 2400,
    navSpeed: 600,
    navText: ['left', 'right'],
    responsive: {
      0: {
        items: 1,
      },
    },
    nav: true,
  };
  product!: Product;
  isLoading: boolean = false;
  id!: string;
  constructor(
    private _Cartservices: Cartservices,
    private _Toastr: ToastrService,
    private _ProductService: ProductService,
    private _ActivatedRoute: ActivatedRoute
  ) {}

  getProductDataById() {
    this.isLoading = true;
    this._ActivatedRoute.params.subscribe({
      next: (res) => {
        this.id = res['id'];
      },
    });

    this._ProductService
      .getSpecificPreoduct(this.id)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (res) => {
          this.product = res.data; // ensure your ProductDetails has { data: Product }
          console.log(this.product);
        },
        error: (err) => {
          console.error(err);
        },
      });
  }

  addToCart(productId: string) {
    this._Cartservices.addToCart(productId).subscribe({
      next: (res) => {
        this._Toastr.success(res?.message || 'Added to cart');
        this._Cartservices.cartNo.next(res.numOfCartItems);
      },
      error: (err) =>
        this._Toastr.error(err?.error?.message || 'Failed to add to cart'),
    });
  }

  ngOnInit(): void {
    this.getProductDataById();
  }
}
