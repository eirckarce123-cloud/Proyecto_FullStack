'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();

  return (
    <nav className="nav">
      <Link href="/" className="brand">🛒 Tienda Tech</Link>
      <div className="nav-links">
        <Link href="/cart">Carrito ({count})</Link>
        {user ? (
          <>
            <Link href="/orders">Mis pedidos</Link>
            <span>Hola, {user.name.split(' ')[0]}</span>
            <button className="btn secondary" onClick={logout}>Salir</button>
          </>
        ) : (
          <>
            <Link href="/login">Ingresar</Link>
            <Link href="/register">Registrarme</Link>
          </>
        )}
      </div>
    </nav>
  );
}
