'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { api, Order } from '@/services/api';

export default function OrdersPage() {
  const { token, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    if (loading) return;
    // Ruta protegida: sin sesión, redirige al login
    if (!token) {
      router.push('/login');
      return;
    }
    api<Order[]>('/orders', {}, token).then(setOrders).catch((e) => setError(e.message));
  }, [token, loading, router]);

  return (
    <>
      <h1>Mis pedidos</h1>
      {error && <p className="err">{error}</p>}
      {!orders.length && !error && <p>Aún no has realizado pedidos.</p>}
      {orders.map((o) => (
        <div className="card" key={o._id}>
          <div className="row">
            <span>{new Date(o.createdAt).toLocaleString()}</span>
            <span className={`badge ${o.status}`}>{o.status}</span>
            <strong>S/ {o.total.toFixed(2)}</strong>
            <button className="btn secondary" onClick={() => setOpenId(openId === o._id ? null : o._id)}>
              Detalle
            </button>
          </div>
          {openId === o._id &&
            o.items.map((it, idx) => (
              <div key={idx}>
                {it.quantity} × {it.name} — S/ {it.price.toFixed(2)}
              </div>
            ))}
        </div>
      ))}
    </>
  );
}
