import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { Observable } from 'rxjs';
import { ProductDetails, ProductResponse } from '../../interfaces/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private _HttpClient: HttpClient) {}

  getAllPreoduct(page:string): Observable<ProductResponse> {
    return this._HttpClient.get<ProductResponse>(
      `${environment.baseUrl}api/v1/products?page=${page}`
    );
  }

    getSpecificPreoduct(id:string): Observable<ProductDetails> {
    return this._HttpClient.get<ProductDetails>(
      `${environment.baseUrl}api/v1/products/${id}`
    );
  }

  getAllPosts(): Observable<any> {
    return this._HttpClient.get<any>(
      `https://jsonplaceholder.typicode.com/posts`
    );
  }

  getAllUsers(): Observable<any> {
    return this._HttpClient.get<any>(
      `https://jsonplaceholder.typicode.com/users`
    );
  }

  getMoviesByName(moviName: string): Observable<any> {
    return this._HttpClient.get<any>(
      `https://www.omdbapi.com/?s=${moviName}&apikey=e8067b53`
    );
  }
}
