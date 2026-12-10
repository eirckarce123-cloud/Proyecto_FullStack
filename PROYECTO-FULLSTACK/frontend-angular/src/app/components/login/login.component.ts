import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-wrap">
      <form class="card login" [formGroup]="form" (ngSubmit)="submit()">
        <h2>Panel administrativo</h2>

        <label>Email</label>
        <input type="email" formControlName="email" placeholder="admin@tienda.com" />
        <small class="err" *ngIf="form.controls.email.touched && form.controls.email.invalid">Email inválido</small>

        <label>Contraseña</label>
        <input type="password" formControlName="password" />
        <small class="err" *ngIf="form.controls.password.touched && form.controls.password.invalid">
          Mínimo 6 caracteres
        </small>

        <p class="err" *ngIf="error">{{ error }}</p>
        <button class="btn" type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Ingresando...' : 'Ingresar' }}
        </button>
      </form>
    </div>
  `,
})
export class LoginComponent {
  loading = false;
  error = '';

  // Formulario reactivo: las validaciones viven en el código, no en el HTML
  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: (res) => {
        if (res.user.role !== 'admin') {
          this.auth.logout();
          this.error = 'Solo los administradores pueden entrar aquí';
          this.loading = false;
          return;
        }
        this.router.navigate(['/dashboard']);
      },
      error: (e) => {
        this.error = e.error?.message || 'Error al iniciar sesión';
        this.loading = false;
      },
    });
  }
}
