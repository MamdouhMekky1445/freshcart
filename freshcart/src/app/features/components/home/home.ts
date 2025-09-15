import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product/product-service';
import { Product } from '../../interfaces/product';
import { Productcard } from '../../../shared/components/productcard/productcard';
import { Homeslider } from '../layout/homeslider/homeslider';
import { Categoryslider } from '../layout/categoryslider/categoryslider';
import { RouterLink } from '@angular/router';
import { OnsearchPipe } from '../../../shared/pipes/onsearch/onsearch-pipe';
import { FormsModule, ɵInternalFormsSharedModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [
    Productcard,
    Homeslider,
    Categoryslider,
    OnsearchPipe,
    ɵInternalFormsSharedModule,
    FormsModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  product_list: Product[] = [];
  isLoding = false;
  searchword = '';

  // simple pagination state
  currentPage = 1;
  totalPages = 2;

  constructor(private _ProductService: ProductService) {}

  ngOnInit(): void {
    this.loadPage(1);
  }

  private loadPage(page: number) {
    this.isLoding = true;
    this.currentPage = page;

    this._ProductService.getAllPreoduct(String(page)).subscribe({
      next: (res) => {
        this.product_list = res.data;
        this.isLoding = false;
      },
      error: (err) => {
        console.log(err);
        this.product_list = [];
        this.isLoding = false;
      },
    });
  }

  goToPage(p: number) {
    if (p < 1 || p > this.totalPages || p === this.currentPage) return;
    this.loadPage(p);
  }

  prevPage() {
    if (this.currentPage > 1) this.loadPage(this.currentPage - 1);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) this.loadPage(this.currentPage + 1);
  }

  getRandomIndex(max: number): number {
    return Math.floor(Math.random() * (max + 1));
  }
}
