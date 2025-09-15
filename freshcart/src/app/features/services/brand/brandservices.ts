import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { BrandResponses } from '../../interfaces/brand';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Brandservices {
  constructor(private _HttpClient: HttpClient) {}

  getAllBrands(page: string): Observable<BrandResponses> {
    return this._HttpClient.get<BrandResponses>(
      `${environment.baseUrl}api/v1/brands?page=${page}`
    );
  }
}
