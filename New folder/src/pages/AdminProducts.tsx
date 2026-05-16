import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Save, Trash2 } from "lucide-react";
import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { apiCreateProduct, apiDeleteProduct, apiGetProducts, apiUpdateProduct, type ApiProduct } from "../api/products";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";
import { formatBDT } from "../utils/format";

export default function AdminProducts() {
  const auth = useAuth();
  const toast = useToast();

  const [list, setList] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(false);

  const isAdmin = auth.user?.role === "admin";

  const token = auth.token;

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      try {
        const res = await apiGetProducts();
        if (!alive) return;
        setList(res.products);
      } catch (e: any) {
        toast.push({ title: "Backend not reachable", message: e?.message ?? "", variant: "error" });
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [toast]);

  const canUse = Boolean(token && isAdmin);

  const sorted = useMemo(() => {
    return list.slice().sort((a, b) => `${a.brand} ${a.name}`.localeCompare(`${b.brand} ${b.name}`));
  }, [list]);

  if (!auth.user) {
    return (
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <Container className="py-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <div className="text-xl font-black text-white">Admin products</div>
            <div className="mt-2 text-sm text-white/70">Sign in as admin to manage products.</div>
            <Link to="/login?next=/admin/products" className="mt-6 inline-block">
              <Button>Sign in</Button>
            </Link>
          </div>
        </Container>
      </motion.main>
    );
  }

  if (!isAdmin) {
    return (
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <Container className="py-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <div className="text-xl font-black text-white">Access denied</div>
            <div className="mt-2 text-sm text-white/70">This page is for admin only.</div>
            <Link to="/account" className="mt-6 inline-block">
              <Button variant="secondary">Back to account</Button>
            </Link>
          </div>
        </Container>
      </motion.main>
    );
  }

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Admin</div>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">Products</h1>
            <p className="mt-2 max-w-2xl text-sm text-white/70">
              Update stock and price. Changes are saved in the backend database.
            </p>
          </div>
          <Button
            onClick={async () => {
              if (!token) return;
              try {
                const res = await apiCreateProduct(token, {
                  name: "New Perfume",
                  brand: "Brand",
                  priceBDT: 10000,
                  stock: 0,
                  description: "",
                  notes: [],
                  image: "/images/products/aventus.png",
                  gender: "Unisex",
                  concentration: "EDP",
                  sizeMl: 100,
                });
                setList((prev) => [res.product, ...prev]);
                toast.push({ title: "Product created", variant: "success" });
              } catch (e: any) {
                toast.push({ title: "Create failed", message: e?.message ?? "", variant: "error" });
              }
            }}
            disabled={!canUse}
          >
            <Plus className="h-4 w-4" /> New product
          </Button>
        </div>

        <div className="mt-6 grid gap-4">
          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white/70">Loading…</div>
          ) : (
            sorted.map((p) => (
              <ProductRow
                key={p.id}
                product={p}
                token={token!}
                onUpdated={(next) => setList((prev) => prev.map((x) => (x.id === next.id ? next : x)))}
                onDeleted={() => setList((prev) => prev.filter((x) => x.id !== p.id))}
              />
            ))
          )}
        </div>
      </Container>
    </motion.main>
  );
}

function ProductRow({
  product,
  token,
  onUpdated,
  onDeleted,
}: {
  product: ApiProduct;
  token: string;
  onUpdated: (p: ApiProduct) => void;
  onDeleted: () => void;
}) {
  const toast = useToast();
  const [price, setPrice] = useState(String(product.priceBDT));
  const [stock, setStock] = useState(String(product.stock ?? 0));
  const [saving, setSaving] = useState(false);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50">{product.brand}</div>
          <div className="mt-1 truncate text-lg font-black text-white">{product.name}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge>{product.concentration}</Badge>
            <Badge>{product.sizeMl}ml</Badge>
            <Badge className="border-amber-400/30 bg-amber-400/10 text-amber-100">{formatBDT(product.priceBDT)}</Badge>
            <Badge className={product.stock > 0 ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-50" : "border-rose-500/30 bg-rose-500/10 text-rose-50"}>
              Stock: {product.stock}
            </Badge>
          </div>
          <div className="mt-3 text-xs text-white/45">ID: {product.id}</div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 md:w-[420px]">
          <label className="grid gap-2">
            <span className="text-xs font-semibold text-white/60">Price (BDT)</span>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              inputMode="numeric"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-xs font-semibold text-white/60">Stock</span>
            <input
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              inputMode="numeric"
            />
          </label>
          <div className="grid gap-2">
            <span className="text-xs font-semibold text-white/60">Actions</span>
            <div className="flex gap-2">
              <Button
                onClick={async () => {
                  setSaving(true);
                  try {
                    const res = await apiUpdateProduct(token, product.id, {
                      priceBDT: Number(price),
                      stock: Number(stock),
                    });
                    onUpdated(res.product);
                    toast.push({ title: "Saved", message: `${product.brand} ${product.name}`, variant: "success" });
                  } catch (e: any) {
                    toast.push({ title: "Save failed", message: e?.message ?? "", variant: "error" });
                  } finally {
                    setSaving(false);
                  }
                }}
                disabled={saving}
              >
                <Save className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                onClick={async () => {
                  if (!confirm("Delete this product?")) return;
                  try {
                    await apiDeleteProduct(token, product.id);
                    onDeleted();
                    toast.push({ title: "Deleted", variant: "default" });
                  } catch (e: any) {
                    toast.push({ title: "Delete failed", message: e?.message ?? "", variant: "error" });
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
