import ProductList from '@/components/ProductList';
import { API_URL, Product } from '@/services/api';

// Server Component: se ejecuta en el servidor. El resultado se cachea y se
// regenera cada 60 segundos (ISR) -> la página carga rápido y es buena para SEO.
async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/products?limit=100`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.items;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const products = await getProducts();
  return (
    <>
      <h1>Catálogo</h1>
      <ProductList products={products} />
    </>
  );
}
