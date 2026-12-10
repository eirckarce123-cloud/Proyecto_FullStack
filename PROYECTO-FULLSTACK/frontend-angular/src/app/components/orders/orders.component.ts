import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Order, OrderStatus } from '../../models';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Pedidos</h2>
    <table class="card">
      <thead>
        <tr><th>Fecha</th><th>Cliente</th><th>Total</th><th>Estado</th><th></th></tr>
      </thead>
      <tbody>
        <ng-container *ngFor="let o of orders">
          <tr>
            <td>{{ o.createdAt | date: 'short' }}</td>
            <td>{{ o.user?.name }}<br /><small>{{ o.user?.email }}</small></td>
            <td>{{ o.total | currency: 'S/ ' }}</td>
            <td>
              <select [value]="o.status" (change)="changeStatus(o, $any($event.target).value)">
                <option *ngFor="let s of statuses" [value]="s">{{ s }}</option>
              </select>
            </td>
            <td><button class="btn small" (click)="toggle(o._id)">Detalle</button></td>
          </tr>
          <tr *ngIf="openId === o._id" class="detail">
            <td colspan="5">
              <div *ngFor="let it of o.items">{{ it.quantity }} × {{ it.name }} — {{ it.price | currency: 'S/ ' }}</div>
            </td>
          </tr>
        </ng-container>
        <tr *ngIf="!orders.length"><td colspan="5">Aún no hay pedidos</td></tr>
      </tbody>
    </table>
  `,
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  openId: string | null = null;
  statuses: OrderStatus[] = ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'];

  constructor(private api: OrderService) {}

  ngOnInit() {
    this.api.list().subscribe((o) => (this.orders = o));
  }

  toggle(id: string) {
    this.openId = this.openId === id ? null : id;
  }

  changeStatus(order: Order, status: OrderStatus) {
    this.api.updateStatus(order._id, status).subscribe((updated) => (order.status = updated.status));
  }
}
