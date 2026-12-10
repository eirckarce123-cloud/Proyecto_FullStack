'use client';

import { useMemo, useState } from 'react';
import { Product } from '@/services/api';
import { useCart } from '@/context/CartContext';

export default function ProductList({ products }: { products: Product[] }) {
  const { add } = useCart();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), [products]);

  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(q.toLowerCase()) && (!category || p.category === category)
  );

  return (
    <>
      <div className="filters">
        <input placeholder="Buscar producto..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Todas las categorías</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid">
        {filtered.map((p) => (
          <div className="card" key={p._id}>
            {p.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.imageUrl} alt={p.name} loading="lazy" />
            ) : (
              <div className="placeholder">📦</div>
            )}
            <h3>{p.name}</h3>
            <small>{p.category}</small>
            <p>{p.description}</p>
            <strong>S/ {p.price.toFixed(2)}</strong>
            <small>{p.stock > 0 ? `Stock: ${p.stock}` : 'Agotado'}</small>
            <button className="btn" disabled={p.stock === 0} onClick={() => add(p)}>
              Agregar al carrito
            </button>
          </div>
        ))}
        {!filtered.length && <p>No se encontraron productos.</p>}
      </div>
    </>
  );
}
