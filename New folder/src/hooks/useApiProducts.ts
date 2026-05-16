import { useEffect, useMemo, useState } from "react";
import { apiGetProducts, type ApiProduct } from "../api/products";
import { products as fallbackProducts } from "../data/products";

export function useApiProducts() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await apiGetProducts();
        if (!alive) return;
        setProducts(res.products);
        setUsingFallback(false);
      } catch (e: any) {
        if (!alive) return;
        // fallback to local static list so the site still works without backend.
        const withStock = fallbackProducts.map((p) => ({ ...p, stock: 999 } as ApiProduct));
        setProducts(withStock);
        setUsingFallback(true);
        setError(e?.message ?? "Backend not reachable. Using demo data.");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const productMap = useMemo(() => {
    const m = new Map<string, ApiProduct>();
    for (const p of products) m.set(p.id, p);
    return m;
  }, [products]);

  return { products, productMap, loading, error, usingFallback, refresh: async () => {
    const res = await apiGetProducts();
    setProducts(res.products);
    setUsingFallback(false);
    setError(null);
  }};
}
