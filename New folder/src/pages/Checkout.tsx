import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Receipt } from "lucide-react";
import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { BkashDemoModal } from "../components/BkashDemoModal";
import { products } from "../data/products";
import { useCart } from "../store/cart";
import { useOrders, cartLinesToOrderItems, computeCartTotalBDT } from "../store/orders";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";
import { apiCreateOrder } from "../api/orders";
import { formatBDT } from "../utils/format";

function makeInvoice() {
  return `INV-${new Date().toISOString().slice(0, 10)}-${Math.floor(Math.random() * 9000 + 1000)}`;
}

export default function Checkout() {
  const cart = useCart();
  const orders = useOrders();
  const auth = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("01");
  const [address, setAddress] = useState("");
  const [openBkash, setOpenBkash] = useState(false);
  const [invoice] = useState(() => makeInvoice());

  const totalBDT = useMemo(() => computeCartTotalBDT(cart.lines), [cart.lines]);
  const cartItems = useMemo(() => {
    return cart.lines
      .map((l) => {
        const p = products.find((x) => x.id === l.productId);
        if (!p) return null;
        return { ...l, p, lineTotal: p.priceBDT * l.qty };
      })
      .filter(Boolean) as Array<{ productId: string; qty: number; p: (typeof products)[number]; lineTotal: number }>;
  }, [cart.lines]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-10">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to cart
        </Link>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Checkout</div>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">Pay securely</h1>
            <p className="mt-2 max-w-2xl text-sm text-white/70">
              This is a demo checkout flow. We’ll save the order details locally and simulate a bKash payment.
            </p>
          </div>
          <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/80 sm:block">
            Invoice: <span className="font-black text-white">{invoice}</span>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <div className="text-xl font-black text-white">Your cart is empty</div>
            <div className="mt-2 text-sm text-white/70">Add products before checkout.</div>
            <Link to="/shop" className="mt-6 inline-block">
              <Button>Shop perfumes</Button>
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-lg font-black text-white">Customer info</div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <label className="grid gap-2 sm:col-span-2">
                    <span className="text-xs font-semibold text-white/60">Full name</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
                      placeholder="Your name"
                      required
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-semibold text-white/60">Phone</span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
                      placeholder="01XXXXXXXXX"
                      required
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-xs font-semibold text-white/60">City / Area</span>
                    <input
                      className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
                      placeholder="Dhaka"
                    />
                  </label>
                  <label className="grid gap-2 sm:col-span-2">
                    <span className="text-xs font-semibold text-white/60">Address</span>
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="min-h-28 rounded-xl border border-white/10 bg-zinc-950/40 p-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
                      placeholder="House, road, area..."
                      required
                    />
                  </label>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-lg font-black text-white">Order items</div>
                <div className="mt-4 grid gap-3">
                  {cartItems.map((l) => (
                    <div
                      key={l.productId}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 p-4"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-black text-white">{l.p.brand} {l.p.name}</div>
                        <div className="mt-1 text-xs text-white/60">Qty: {l.qty}</div>
                      </div>
                      <div className="text-sm font-black text-amber-200">{formatBDT(l.lineTotal)}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-fit rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="text-lg font-black text-white">Total</div>
                <div className="text-xl font-black text-amber-200">{formatBDT(totalBDT)}</div>
              </div>
              <div className="mt-4 text-xs text-white/55">
                Payment method: bKash (Demo)
              </div>

              <Button
                className="mt-5 w-full"
                onClick={() => {
                  if (!auth.user || !auth.token) {
                    toast.push({
                      title: "Sign in required",
                      message: "Please sign in before checkout.",
                      variant: "error",
                    });
                    navigate(`/login?next=${encodeURIComponent("/checkout")}`);
                    return;
                  }
                  if (!name.trim() || !phone.trim() || !address.trim()) {
                    toast.push({ title: "Missing info", message: "Please fill name, phone, and address.", variant: "error" });
                    return;
                  }
                  setOpenBkash(true);
                }}
              >
                Pay with bKash (Demo)
              </Button>

              <div className="mt-3 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/20 p-4 text-xs text-white/60">
                <Receipt className="h-4 w-4 text-amber-200" />
                After payment, you’ll see an order confirmation and this order will appear in the demo admin page.
              </div>

              <Link to="/shop" className="mt-3 block">
                <Button variant="secondary" className="w-full">Continue shopping</Button>
              </Link>
            </div>
          </div>
        )}

        <BkashDemoModal
          open={openBkash}
          amountBDT={totalBDT}
          invoice={invoice}
          onCancel={() => setOpenBkash(false)}
          onSuccess={async ({ paymentID, trxID, payerMobile }) => {
            const items = cartLinesToOrderItems(cart.lines);

            // Always keep a local record (demo fallback)
            const localOrder = orders.addPaidOrder({
              customer: { name: name.trim(), phone: phone.trim(), address: address.trim() },
              items,
              totalBDT,
              payment: { method: "bKash (Demo)", paymentID, trxID, payerMobile },
            });

            // Save to backend (real tracking)
            try {
              if (!auth.token) throw new Error("Not signed in");
              await apiCreateOrder(auth.token, {
                customer: { name: name.trim(), phone: phone.trim(), address: address.trim() },
                items: cart.lines.map((l) => ({ productId: l.productId, qty: l.qty })),
                payment: { method: "bKash (Demo)", paymentID, trxID, payerMobile },
              });
            } catch (e: any) {
              toast.push({
                title: "Backend not saved",
                message: e?.message ?? "Order saved locally only.",
                variant: "error",
              });
            }

            cart.clear();
            setOpenBkash(false);
            toast.push({ title: "Payment successful", message: `Order ${localOrder.id} created`, variant: "success" });
            navigate(`/order-success/${localOrder.id}`);
          }}
        />
      </Container>
    </motion.main>
  );
}
