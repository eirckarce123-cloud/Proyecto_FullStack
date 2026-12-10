import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from '../config';
import { Order, OrderStatus, Stats } from '../models';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private http: HttpClient) {}

  list() {
    return this.http.get<Order[]>(`${API_URL}/orders`);
  }

  updateStatus(id: string, status: OrderStatus) {
    return this.http.patch<Order>(`${API_URL}/orders/${id}/status`, { status });
  }

  stats() {
    return this.http.get<Stats>(`${API_URL}/stats`);
  }
}
