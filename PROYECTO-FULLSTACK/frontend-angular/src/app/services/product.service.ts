import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { API_URL } from '../config';
import { Product } from '../models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  list(filters: { q?: string; category?: string } = {}) {
    let params = new HttpParams();
    if (filters.q) params = params.set('q', filters.q);
    if (filters.category) params = params.set('category', filters.category);
    return this.http.get<{ items: Product[]; total: number }>(`${API_URL}/products`, { params });
  }

  create(p: Product) {
    return this.http.post<Product>(`${API_URL}/products`, p);
  }

  update(id: string, p: Product) {
    return this.http.put<Product>(`${API_URL}/products/${id}`, p);
  }

  remove(id: string) {
    return this.http.delete(`${API_URL}/products/${id}`);
  }
}
