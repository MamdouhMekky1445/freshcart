import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../services/product/product-service';
import { Product, ProductResponse } from '../../interfaces/product';
import { Category, CategoryResponse } from '../../interfaces/category';
import { Productcard } from '../../../shared/components/productcard/productcard';
import { Categoryservice } from '../../services/categories/categoryservice';
import { forkJoin, of } from 'rxjs';
import { map, catchError, finalize } from 'rxjs/operators';

@Component({
  selector: 'app-categories-page',
  standalone: true,
  imports: [FormsModule, Productcard],
  templateUrl: './categories.html',
})
export class Categories implements OnInit {
  // state
  isLoadingCats = false;
  isLoadingProducts = false;

  categories: Category[] = [];
  search = '';

  selectedCategory: Category | null = null;
  categoryProducts: Product[] = [];

  constructor(
    private _ProductService: ProductService,
    private _Categoryservice: Categoryservice
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  // Load all categories (you’ll have a CategoryService; using ProductService only as example)
  private loadCategories(): void {
    this.isLoadingCats = true;

    // Replace with your real CategoryService.getAllCategories()
    // Below is just a placeholder pattern:
    this._Categoryservice.getAllCategories?.().subscribe({
      next: (res: CategoryResponse) => {
        this.categories = res?.data ?? [];
        this.isLoadingCats = false;
      },
      error: () => {
        this.categories = [];
        this.isLoadingCats = false;
      },
    });
  }

  // When a category is picked
  selectCategory(cat: Category): void {
    this.selectedCategory = cat;
    this.loadProductsForCategory(cat._id);
  }

  clearSelection(): void {
    this.selectedCategory = null;
    this.categoryProducts = [];
  }

  // Load products for selected category (pages 1 + 2)
private loadProductsForCategory(categoryId: string): void {
  this.isLoadingProducts = true;

  const pages = ['1', '2'];

  forkJoin(
    pages.map(p =>
      this._ProductService.getAllPreoduct(p).pipe(
        // if page 2 doesn't exist or any page errors, keep going with what we have
        catchError(() => of({ data: [] } as any))
      )
    )
  )
    .pipe(
      // flatten the two result sets into one array
      map(responses => responses.flatMap(r => r?.data ?? [])),
      // filter by category
      map(all => all.filter(p => p.category?._id === categoryId)),
      finalize(() => (this.isLoadingProducts = false))
    )
    .subscribe({
      next: products => (this.categoryProducts = products),
      error: () => (this.categoryProducts = []),
    });
}

  // derived view: search categories
  get filteredCategories(): Category[] {
    const q = this.search.trim().toLowerCase();
    if (!q) return this.categories;
    return this.categories.filter((c) => c.name.toLowerCase().includes(q));
  }
}
