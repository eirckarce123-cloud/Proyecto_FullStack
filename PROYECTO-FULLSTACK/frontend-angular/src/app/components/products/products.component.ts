import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="row">
      <h2>Productos</h2>
      <button class="btn" (click)="newProduct()">+ Nuevo</button>
    </div>

    <!-- Búsqueda y filtro -->
    <div class="row filters">
      <input [formControl]="search" placeholder="Buscar por nombre..." />
      <button class="btn secondary" (click)="load()">Buscar</button>
    </div>

    <!-- Formulario crear / editar -->
    <form *ngIf="showForm" class="card form" [formGroup]="form" (ngSubmit)="save()">
      <h3>{{ editingId ? 'Editar producto' : 'Nuevo producto' }}</h3>
      <input formControlName="name" placeholder="Nombre" />
      <input formControlName="category" placeholder="Categoría" />
      <input formControlName="price" type="number" placeholder="Precio" />
      <input formControlName="stock" type="number" placeholder="Stock" />
      <input formControlName="imageUrl" placeholder="URL de imagen (opcional)" />
      <textarea formControlName="description" placeholder="Descripción"></textarea>
      <p class="err" *ngIf="error">{{ error }}</p>
      <div class="row">
        <button class="btn" type="submit" [disabled]="form.invalid">Guardar</button>
        <button class="btn secondary" type="button" (click)="showForm = false">Cancelar</button>
      </div>
    </form>

    <table class="card">
      <thead>
        <tr><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th><th></th></tr>
      </thead>
      <tbody>
        <tr *ngFor="let p of products">
          <td>{{ p.name }}</td>
          <td>{{ p.category }}</td>
          <td>{{ p.price | currency: 'S/ ' }}</td>
          <td>{{ p.stock }}</td>
          <td class="actions">
            <button class="btn small" (click)="edit(p)">Editar</button>
            <button class="btn small danger" (click)="remove(p)">Eliminar</button>
          </td>
        </tr>
        <tr *ngIf="!products.length"><td colspan="5">Sin resultados</td></tr>
      </tbody>
    </table>
  `,
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  showForm = false;
  editingId: string | null = null;
  error = '';

  search = this.fb.nonNullable.control('');

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    category: ['', [Validators.required, Validators.minLength(2)]],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    imageUrl: [''],
    description: [''],
  });

  constructor(private fb: FormBuilder, private api: ProductService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.api.list({ q: this.search.value }).subscribe((res) => (this.products = res.items));
  }

  newProduct() {
    this.editingId = null;
    this.form.reset({ name: '', category: '', price: 0, stock: 0, imageUrl: '', description: '' });
    this.showForm = true;
  }

  edit(p: Product) {
    this.editingId = p._id!;
    this.form.patchValue({ ...p, imageUrl: p.imageUrl || '', description: p.description || '' });
    this.showForm = true;
  }

  save() {
    const data = this.form.getRawValue() as Product;
    const req = this.editingId ? this.api.update(this.editingId, data) : this.api.create(data);
    req.subscribe({
      next: () => {
        this.showForm = false;
        this.error = '';
        this.load();
      },
      error: (e) => (this.error = e.error?.errors?.join(', ') || e.error?.message || 'Error al guardar'),
    });
  }

  remove(p: Product) {
    if (!confirm(`¿Eliminar "${p.name}"?`)) return;
    this.api.remove(p._id!).subscribe(() => this.load());
  }
}
