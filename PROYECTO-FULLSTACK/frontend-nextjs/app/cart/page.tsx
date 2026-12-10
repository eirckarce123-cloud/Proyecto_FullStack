'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';

export default function CartPage() {
  const { items, setQuantity, remove, clear, total } = useCart();
  const { token } = useAuth();
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const checkout = async () => {
    if (!token) return router.push('/login');
    setError('');
    setLoading(true);
    try {
      // Solo se envían IDs y cantidades; el backend calcula los precios
      await api(
        '/orders',
        {
          method: 'POST',
          body: JSON.stringify({ items: items.map((i) => ({ productId: i.product._id, quantity: i.quantity })) }),
        },
        token
      );
      clear();
      router.push('/orders');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!items.length) return <h1>Tu carrito está vacío</h1>;

  return (
    <>
      <h1>Carrito</h1>
      <table className="card">
        <thead>
          <tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.product._id}>
              <td>{i.product.name}</td>
              <td>S/ {i.product.price.toFixed(2)}</td>
              <td>
                <input
                  type="number"
                  min={1}
                  max={i.product.stock}
                  value={i.quantity}
                  onChange={(e) => setQuantity(i.product._id, Number(e.target.value))}
                />
              </td>
              <td>S/ {(i.product.price * i.quantity).toFixed(2)}</td>
              <td><button className="btn danger" onClick={() => remove(i.product._id)}>Quitar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Total: S/ {total.toFixed(2)}</h2>
      {error && <p className="err">{error}</p>}
      <button className="btn" onClick={checkout} disabled={loading}>
        {loading ? 'Procesando...' : token ? 'Realizar pedido' : 'Inicia sesión para comprar'}
      </button>
    </>
  );
}
