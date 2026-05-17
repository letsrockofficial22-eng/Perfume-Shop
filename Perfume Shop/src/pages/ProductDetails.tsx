import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { Container } from "../components/Container";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { QuantityStepper } from "../components/QuantityStepper";
import { useApiProducts } from "../hooks/useApiProducts";
import { formatBDT, formatMl } from "../utils/format";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";

export default function ProductDetails() {
  const { id } = useParams();
  const { productMap, products } = useApiProducts();
  const product = id ? productMap.get(id) : undefined;
  const [qty, setQty] = useState(1);
  const cart = useCart();
  const toast = useToast();

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && (p.brand === product.brand || p.gender === product.gender))
      .slice(0, 3);
  }, [product, products]);

  if (!product) {
    return (
      <Container className="py-16">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="text-2xl font-black text-white">Perfume not found</div>
          <p className="mt-2 text-white/70">The item you’re looking for doesn’t exist.</p>
          <Link to="/shop" className="mt-5 inline-block">
            <Button variant="secondary">
              <ArrowLeft className="h-4 w-4" /> Back to shop
            </Button>
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-10">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to shop
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/5"
          >
            <img
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              className="h-full w-full object-cover"
            />
            <div className="absolute left-5 top-5 flex flex-wrap gap-2">
              <Badge className="border-amber-400/30 bg-amber-400/10 text-amber-100">
                {product.brand}
              </Badge>
              <Badge>
                {product.concentration} • {formatMl(product.sizeMl)}
              </Badge>
              <Badge>{product.gender}</Badge>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Luxury perfume
            </div>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-white">
              {product.name}
            </h1>
            <p className="mt-2 text-white/70">{product.description}</p>

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs text-white/50">Price</div>
                  <div className="mt-1 text-2xl font-black text-amber-200">
                    {formatBDT(product.priceBDT)}
                  </div>
                  {typeof product.stock === "number" ? (
                    <div className="mt-2 text-xs text-white/60">Stock: {product.stock}</div>
                  ) : null}
                </div>
                <div className="flex items-center gap-3">
                  <QuantityStepper value={qty} onChange={setQty} />
                  <Button
                    disabled={typeof product.stock === "number" ? product.stock <= 0 : false}
                    onClick={() => {
                      cart.add(product.id, qty);
                      toast.push({
                        title: "Added to cart",
                        message: `${qty} × ${product.brand} ${product.name}`,
                        variant: "success",
                      });
                    }}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {typeof product.stock === "number" && product.stock <= 0 ? "Out of stock" : "Add"}
                  </Button>
                </div>
              </div>

              <div className="mt-5">
                <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
                  Notes
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.notes.map((n) => (
                    <Badge key={n} className="text-white/85">
                      {n}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs text-white/50">Concentration</div>
                  <div className="mt-1 text-sm font-black text-white">{product.concentration}</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs text-white/50">Size</div>
                  <div className="mt-1 text-sm font-black text-white">{formatMl(product.sizeMl)}</div>
                </div>
              </div>

              <div className="mt-5 text-xs text-white/45">
                Note: This is a demo shop UI. Checkout is not connected to a payment gateway.
              </div>
            </div>
          </motion.div>
        </div>

        {related.length ? (
          <div className="mt-12">
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Related</div>
            <div className="mt-2 text-2xl font-black tracking-tight text-white">You may also like</div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.id}
                  to={`/shop/${p.id}`}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-semibold text-white/60">{p.brand}</div>
                    <div className="mt-1 text-base font-black text-white">{p.name}</div>
                    <div className="mt-3 text-sm font-black text-amber-200">{formatBDT(p.priceBDT)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </motion.main>
  );
}
