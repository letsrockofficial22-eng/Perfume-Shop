import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { QuantityStepper } from "../components/QuantityStepper";
import { useApiProducts } from "../hooks/useApiProducts";
import { useCart } from "../store/cart";
import { formatBDT } from "../utils/format";
import { useToast } from "../store/toast";

export default function CartPage() {
  const cart = useCart();
  const toast = useToast();
  const { productMap } = useApiProducts();

  const enriched = useMemo(() => {
    return cart.lines
      .map((l) => {
        const product = productMap.get(l.productId);
        if (!product) return null;
        return { ...l, product, lineTotal: product.priceBDT * l.qty };
      })
      .filter(Boolean) as Array<{
      productId: string;
      qty: number;
      product: any;
      lineTotal: number;
    }>;
  }, [cart.lines, productMap]);

  const subtotal = useMemo(() => enriched.reduce((sum, l) => sum + l.lineTotal, 0), [enriched]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Cart</div>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Your bag
            </h1>
          </div>
          {cart.lines.length ? (
            <button
              className="text-sm font-semibold text-white/70 hover:text-white"
              onClick={() => {
                cart.clear();
                toast.push({ title: "Cart cleared", variant: "default" });
              }}
            >
              Clear
            </button>
          ) : null}
        </div>

        {enriched.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/5">
              <ShoppingBag className="h-6 w-6 text-white/70" />
            </div>
            <div className="mt-4 text-xl font-black text-white">Your cart is empty</div>
            <div className="mt-2 text-sm text-white/70">Add some luxury to your collection.</div>
            <Link to="/shop" className="mt-6 inline-block">
              <Button>
                Shop perfumes <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="grid gap-4">
                {enriched.map((l) => (
                  <div
                    key={l.productId}
                    className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-center"
                  >
                    <img
                      src={l.product.image}
                      alt={l.product.name}
                      className="h-28 w-28 rounded-2xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
                        {l.product.brand}
                      </div>
                      <div className="mt-1 truncate text-lg font-black text-white">
                        {l.product.name}
                      </div>
                      <div className="mt-2 text-sm font-black text-amber-200">
                        {formatBDT(l.product.priceBDT)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <QuantityStepper
                        value={l.qty}
                        onChange={(v) => cart.setQty(l.productId, v)}
                      />
                      <div className="min-w-[120px] text-right">
                        <div className="text-xs text-white/50">Line total</div>
                        <div className="text-sm font-black text-white">{formatBDT(l.lineTotal)}</div>
                      </div>
                      <button
                        className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                        aria-label="Remove"
                        onClick={() => {
                          cart.remove(l.productId);
                          toast.push({ title: "Removed from cart", message: `${l.product.brand} ${l.product.name}` });
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-fit rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-lg font-black text-white">Summary</div>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="flex items-center justify-between text-white/70">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">{formatBDT(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-white/70">
                  <span>Shipping</span>
                  <span className="font-semibold text-white">BDT 0</span>
                </div>
                <div className="h-px w-full bg-white/10" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white/80">Total</span>
                  <span className="text-lg font-black text-amber-200">{formatBDT(subtotal)}</span>
                </div>
              </div>

              <Link to="/checkout">
                <Button className="mt-5 w-full">
                  Proceed to checkout <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/shop" className="mt-3 block">
                <Button className="w-full" variant="secondary">
                  Continue shopping
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Container>
    </motion.main>
  );
}
