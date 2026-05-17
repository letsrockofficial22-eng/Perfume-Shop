import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { useOrders } from "../store/orders";
import { formatBDT } from "../utils/format";

export default function OrderSuccess() {
  const { id } = useParams();
  const { orders } = useOrders();

  const order = useMemo(() => orders.find((o) => o.id === id), [orders, id]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-500/10">
            <CheckCircle2 className="h-8 w-8 text-emerald-200" />
          </div>
          <div className="mt-4 text-2xl font-black text-white">Order confirmed</div>
          <p className="mt-2 text-sm text-white/70">
            Thanks for your purchase. This is a demo order confirmation.
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-5 text-left">
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Order</div>
            <div className="mt-1 text-sm font-black text-white">{order?.id ?? id}</div>
            {order ? (
              <div className="mt-3 grid gap-2 text-sm">
                <div className="flex items-center justify-between text-white/70">
                  <span>Total</span>
                  <span className="font-black text-amber-200">{formatBDT(order.totalBDT)}</span>
                </div>
                <div className="flex items-center justify-between text-white/70">
                  <span>bKash TrxID</span>
                  <span className="font-semibold text-white">{order.payment.trxID}</span>
                </div>
                <div className="flex items-center justify-between text-white/70">
                  <span>Payer</span>
                  <span className="font-semibold text-white">{order.payment.payerMobile}</span>
                </div>
              </div>
            ) : (
              <div className="mt-3 text-sm text-white/70">Order details not found on this device.</div>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link to="/shop">
              <Button>
                Continue shopping <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/admin/orders">
              <Button variant="secondary">View demo admin orders</Button>
            </Link>
          </div>

          <div className="mt-6 text-xs text-white/45">
            For a real store: you’ll want orders saved in a database (not localStorage) and an admin login.
          </div>
        </div>
      </Container>
    </motion.main>
  );
}
