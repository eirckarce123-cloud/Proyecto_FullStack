import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="shell">
      <aside>
        <h3>🛒 Tienda Tech</h3>
        <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
        <a routerLink="/products" routerLinkActive="active">Productos</a>
        <a routerLink="/orders" routerLinkActive="active">Pedidos</a>
        <div class="spacer"></div>
        <small>{{ auth.user?.name }}</small>
        <button class="btn secondary" (click)="auth.logout()">Cerrar sesión</button>
      </aside>
      <main><router-outlet /></main>
    </div>
  `,
})
export class LayoutComponent {
  constructor(public auth: AuthService) {}
}
