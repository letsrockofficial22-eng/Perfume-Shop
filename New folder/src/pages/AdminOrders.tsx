import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { products as staticProducts } from "../data/products";
import { apiGetAllOrders, type ApiOrder } from "../api/orders";
import { useAuth } from "../store/auth";
import { useOrders } from "../store/orders";
import { useToast } from "../store/toast";
import { formatBDT } from "../utils/format";

export default function AdminOrders() {
  const auth = useAuth();
  const toast = useToast();
  const demo = useOrders();

  const [query, setQuery] = useState("");
  const [serverOrders, setServerOrders] = useState<ApiOrder[] | null>(null);
  const [loading, setLoading] = useState(false);

  const isAdmin = auth.user?.role === "admin";

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!auth.token || !isAdmin) return;
      setLoading(true);
      try {
        const res = await apiGetAllOrders(auth.token);
        if (!alive) return;
        setServerOrders(res.orders);
      } catch (e: any) {
        if (!alive) return;
        setServerOrders(null);
        toast.push({
          title: "Backend not reachable",
          message: e?.message ?? "Showing local demo orders (if any).",
          variant: "error",
        });
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [auth.token, isAdmin, toast]);

  if (!auth.user) {
    return (
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <Container className="py-16">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <div className="text-xl font-black text-white">Admin orders</div>
            <div className="mt-2 text-sm text-white/70">Sign in as admin to view all purchases.</div>
            <Link to="/login?next=/admin/orders" className="mt-6 inline-block">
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

  const orders = serverOrders ?? (demo.orders as any[]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter((o: any) => {
      const hay = `${o.id} ${o.customer?.name || ""} ${o.customer?.phone || ""} ${o.payment?.trxID || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [orders, query]);

  const productName = (id: string) => {
    const p = staticProducts.find((x) => x.id === id);
    return p ? `${p.brand} ${p.name}` : id;
  };

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Admin</div>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">Orders</h1>
            <p className="mt-2 text-sm text-white/70">
              This page shows all purchases recorded by your backend.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search order id, customer, trx..."
                className="h-11 w-full min-w-[260px] rounded-xl border border-white/10 bg-white/5 pl-10 pr-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              />
            </div>
            <Link to="/admin/products">
              <Button variant="secondary">Products</Button>
            </Link>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
          {loading ? "Loading orders…" : `${filtered.length} order(s)`}
          {serverOrders ? (
            <span className="ml-2">• Source: Backend</span>
          ) : (
            <span className="ml-2 text-white/60">• Source: Local demo (fallback)</span>
          )}
        </div>

        <div className="mt-6 grid gap-4">
          {filtered.map((o: any) => (
            <div key={o.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Order</div>
                  <div className="mt-1 text-lg font-black text-white">{o.id}</div>
                  <div className="mt-2 text-sm text-white/70">
                    {o.customer?.name} • {o.customer?.phone}
                  </div>
                  <div className="mt-1 text-sm text-white/60">{o.customer?.address}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs text-white/50">Total</div>
                  <div className="mt-1 text-xl font-black text-amber-200">{formatBDT(o.totalBDT)}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-50">
                      {o.status || "paid"}
                    </Badge>
                    <Badge className="border-pink-500/30 bg-pink-500/10 text-pink-50">
                      {o.payment?.method || "payment"}
                    </Badge>
                  </div>
                  <div className="mt-3 text-xs text-white/55">TrxID: {o.payment?.trxID || "—"}</div>
                </div>
              </div>

              <div className="mt-5">
                <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Items</div>
                <div className="mt-3 grid gap-2">
                  {(o.items || []).map((it: any, idx: number) => (
                    <div
                      key={`${o.id}-${it.productId}-${idx}`}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 p-4"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-black text-white">{productName(it.productId)}</div>
                        <div className="mt-1 text-xs text-white/60">Qty: {it.qty}</div>
                      </div>
                      <div className="text-sm font-black text-white/90">
                        {formatBDT(Number(it.unitPriceBDT || 0) * Number(it.qty || 0))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 text-xs text-white/45">
                Created: {o.createdAt ? new Date(o.createdAt).toLocaleString() : "—"}
              </div>
            </div>
          ))}

          {filtered.length === 0 && !loading ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/70">
              No orders yet.
            </div>
          ) : null}
        </div>
      </Container>
    </motion.main>
  );
}
