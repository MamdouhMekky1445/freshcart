import { Component } from '@angular/core';
import { BrandData, BrandResponses } from '../../interfaces/brand';
import { Product } from '../../interfaces/product';
import { ProductService } from '../../services/product/product-service';
import { catchError, finalize, forkJoin, map, of } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Productcard } from '../../../shared/components/productcard/productcard';
import { Brandservices } from '../../services/brand/brandservices';

@Component({
  selector: 'app-brandcomponent',
  imports: [FormsModule, Productcard],
  templateUrl: './brandcomponent.html',
  styleUrl: './brandcomponent.scss',
})
export class Brandcomponent {
  // state
  isLoadingBrands = false;
  isLoadingProducts = false;

  brands: BrandData[] = [];
  search = '';

  selectedbrand: BrandData | null = null;
  brandProducts: Product[] = [];

  constructor(
    private _ProductService: ProductService,
    private _Brandservices: Brandservices
  ) {}

  ngOnInit(): void {
    this.loadBrands();
  }

  // Load all Brands (you’ll have a brandService; using ProductService only as example)
  private loadBrands(): void {
    this.isLoadingBrands = true;

    // Replace with your real brandService.getAllBrands()
    // Below is just a placeholder pattern:
    this._Brandservices.getAllBrands?.('1').subscribe({
      next: (res: BrandResponses) => {
        this.brands = res?.data ?? [];
        this.isLoadingBrands = false;
      },
      error: () => {
        this.brands = [];
        this.isLoadingBrands = false;
      },
    });
  }

  // When a brand is picked
  selectBrand(Brand: BrandData): void {
    this.selectedbrand = Brand;
    this.loadProductsForbrand(Brand._id);
  }

  clearSelection(): void {
    this.selectedbrand = null;
    this.brandProducts = [];
  }

  // Load products for selected brand (pages 1 + 2)
  private loadProductsForbrand(brandId: string): void {
    this.isLoadingProducts = true;

    const pages = ['1', '2'];

    forkJoin(
      pages.map((p) =>
        this._ProductService.getAllPreoduct(p).pipe(
          // if page 2 doesn't exist or any page errors, keep going with what we have
          catchError(() => of({ data: [] } as any))
        )
      )
    )
      .pipe(
        // flatten the two result sets into one array
        map((responses) => responses.flatMap((r) => r?.data ?? [])),
        // filter by brand
        map((all) => all.filter((p) => p.brand?._id === brandId)),
        finalize(() => (this.isLoadingProducts = false))
      )
      .subscribe({
        next: (products) => (this.brandProducts = products),
        error: () => (this.brandProducts = []),
      });
  }

  // derived view: search Brands
  get filteredBrands(): BrandData[] {
    const q = this.search.trim().toLowerCase();
    if (!q) return this.brands;
    return this.brands.filter((b) => b.name.toLowerCase().includes(q));
  }
}
