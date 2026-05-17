import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { Badge } from "../components/Badge";
import { useAuth } from "../store/auth";
import { apiGetMyOrders, type ApiOrder } from "../api/orders";
import { formatBDT } from "../utils/format";

export default function Account() {
  const auth = useAuth();
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(false);

  const isAuthed = Boolean(auth.token && auth.user);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!auth.token) return;
      setLoading(true);
      try {
        const res = await apiGetMyOrders(auth.token);
        if (!alive) return;
        setOrders(res.orders);
      } catch {
        if (!alive) return;
        setOrders([]);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [auth.token]);

  const role = auth.user?.role;
  const admin = role === "admin";

  const header = useMemo(() => {
    if (!auth.user) return null;
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Account</div>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">{auth.user.name}</h1>
          <div className="mt-2 text-sm text-white/70">{auth.user.email}</div>
          <div className="mt-3 flex gap-2">
            <Badge className={admin ? "border-amber-400/30 bg-amber-400/10 text-amber-100" : undefined}>
              {auth.user.role}
            </Badge>
          </div>
        </div>
        <Button variant="secondary" onClick={auth.logout}>Sign out</Button>
      </div>
    );
  }, [auth.user, admin, auth.logout]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-10">
        {!isAuthed ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <div className="text-xl font-black text-white">You’re not signed in</div>
            <div className="mt-2 text-sm text-white/70">Sign in to see your orders.</div>
            <Link to="/login?next=/account" className="mt-6 inline-block">
              <Button>Sign in</Button>
            </Link>
          </div>
        ) : (
          <>
            {header}

            {admin ? (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link to="/admin/products">
                  <Button>Admin: Products</Button>
                </Link>
                <Link to="/admin/orders">
                  <Button variant="secondary">Admin: Orders</Button>
                </Link>
              </div>
            ) : null}

            <div className="mt-10">
              <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Orders</div>
              <div className="mt-2 text-2xl font-black tracking-tight text-white">Your purchases</div>

              {loading ? (
                <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-8 text-white/70">Loading…</div>
              ) : orders.length === 0 ? (
                <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-8 text-white/70">
                  No orders yet.
                </div>
              ) : (
                <div className="mt-6 grid gap-4">
                  {orders.map((o) => (
                    <div key={o.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Order</div>
                          <div className="mt-1 text-lg font-black text-white">{o.id}</div>
                          <div className="mt-2 text-xs text-white/55">{new Date(o.createdAt).toLocaleString()}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-white/50">Total</div>
                          <div className="mt-1 text-lg font-black text-amber-200">{formatBDT(o.totalBDT)}</div>
                          <div className="mt-2 text-xs text-white/55">TrxID: {o.payment.trxID || "—"}</div>
                        </div>
                      </div>
                      <div className="mt-4 grid gap-2">
                        {o.items.map((it, idx) => (
                          <div
                            key={`${o.id}-${it.productId}-${idx}`}
                            className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 p-4"
                          >
                            <div className="min-w-0">
                              <div className="truncate text-sm font-black text-white">{it.productId}</div>
                              <div className="mt-1 text-xs text-white/60">Qty: {it.qty}</div>
                            </div>
                            <div className="text-sm font-black text-white/90">{formatBDT(it.unitPriceBDT * it.qty)}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </Container>
    </motion.main>
  );
}
