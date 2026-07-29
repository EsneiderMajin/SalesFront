import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CreateSaleRequest, SaleDetail } from '../../models/sale.model';

@Injectable({ providedIn: 'root' })
export class SalesService {

  constructor(private http: HttpClient) { }

  create(request: CreateSaleRequest): Observable<{ saleId: number }> {
    return this.http.post<{ saleId: number }>('/api/sales', request);
  }

  getDetail(id: number): Observable<SaleDetail> {
    return this.http.get<SaleDetail>(`/api/sales/${id}`);
  }
}