import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { Categoryservice } from '../../../services/categories/categoryservice';
import { Category } from '../../../interfaces/category';

@Component({
  selector: 'app-categoryslider',
  imports: [CarouselModule],
  templateUrl: './categoryslider.html',
  styleUrl: './categoryslider.scss',
})
export class Categoryslider implements OnInit {
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    margin: 16, // space between cards
    stagePadding: 8, // soft edges
    autoplay: true,
    autoplayHoverPause: true,
    autoplayTimeout: 3000, // less jumpy than 1000
    autoplaySpeed: 600,
    navSpeed: 600,
    lazyLoad: true,
    navText: ['‹', '›'], // styled via CSS below
    responsive: {
      0: { items: 2 },
      480: { items: 3 },
      768: { items: 5 },
      1024: { items: 7 },
    },
    nav: true,
  };

  isLoding: boolean = false;
  category_list!: Category[];

  constructor(private _Categoryservice: Categoryservice) {}

  ngOnInit(): void {
    this.getAllCtegoriers();
  }

  getAllCtegoriers() {
    this.isLoding = true;
    this._Categoryservice.getAllCategories().subscribe({
      next: (res) => {
        console.log(res.data);
        this.category_list = res.data;
        this.isLoding = false;
      },
      error: (err) => {
        console.log(err);
        this.isLoding = false;
      },
    });
  }
}
