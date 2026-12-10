// Interfaces TypeScript: describen la forma de los datos que devuelve la API
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'client';
}

export interface Product {
  _id?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl?: string;
}

export interface OrderItem {
  product: string;
  name: string;
  price: number;
  quantity: number;
}

export type OrderStatus = 'pendiente' | 'pagado' | 'enviado' | 'entregado' | 'cancelado';

export interface Order {
  _id: string;
  user: { _id: string; name: string; email: string };
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface Stats {
  users: number;
  products: number;
  orders: number;
  revenue: number;
  ordersByStatus: { status: string; count: number }[];
}
