import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Stats } from '../../models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Dashboard</h2>
    <p *ngIf="error" class="err">{{ error }}</p>
    <div class="cards" *ngIf="stats">
      <div class="card stat"><span>Usuarios</span><strong>{{ stats.users }}</strong></div>
      <div class="card stat"><span>Productos</span><strong>{{ stats.products }}</strong></div>
      <div class="card stat"><span>Pedidos</span><strong>{{ stats.orders }}</strong></div>
      <div class="card stat"><span>Ingresos</span><strong>{{ stats.revenue | currency: 'S/ ' }}</strong></div>
    </div>

    <div class="card" *ngIf="stats">
      <h3>Pedidos por estado</h3>
      <table>
        <thead><tr><th>Estado</th><th>Cantidad</th></tr></thead>
        <tbody>
          <tr *ngFor="let s of stats.ordersByStatus">
            <td><span class="badge {{ s.status }}">{{ s.status }}</span></td>
            <td>{{ s.count }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  stats?: Stats;
  error = '';

  constructor(private orders: OrderService) {}

  ngOnInit() {
    this.orders.stats().subscribe({
      next: (s) => (this.stats = s),
      error: (e) => (this.error = e.error?.message || 'No se pudo cargar'),
    });
  }
}
