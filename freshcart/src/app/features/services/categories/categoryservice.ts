import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { Observable } from 'rxjs';
import { CategoryResponse } from '../../interfaces/category';
@Injectable({
  providedIn: 'root',
})
export class Categoryservice {
  constructor(private _HttpClient: HttpClient) {}

  getAllCategories(): Observable<CategoryResponse> {
    return this._HttpClient.get<CategoryResponse>(
      `${environment.baseUrl}api/v1/categories`
    );
  }
}
