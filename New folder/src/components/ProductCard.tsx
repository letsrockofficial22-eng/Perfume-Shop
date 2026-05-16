import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Sparkles } from "lucide-react";
import type { Product } from "../types";
import { formatBDT, formatMl } from "../utils/format";
import { cn } from "../utils/cn";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const toast = useToast();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -6 }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5",
        "shadow-[0_30px_80px_-60px_rgba(251,191,36,0.65)]"
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.20),transparent_55%)]" />
      </div>

      <Link to={`/shop/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
            loading="lazy"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {product.featured ? (
              <Badge className="border-amber-400/30 bg-amber-400/10 text-amber-100">
                <Sparkles className="h-3.5 w-3.5" /> Featured
              </Badge>
            ) : null}
            <Badge>
              {product.concentration} • {formatMl(product.sizeMl)}
            </Badge>
          </div>
        </div>

        <div className="p-5">
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
            {product.brand}
          </div>
          <div className="mt-1 text-lg font-black tracking-tight text-white">
            {product.name}
          </div>
          <div className="mt-2 line-clamp-2 text-sm text-white/70">{product.description}</div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs text-white/50">Price</div>
              <div className="text-base font-black text-amber-200">{formatBDT(product.priceBDT)}</div>
            </div>
          </div>
        </div>
      </Link>

      <div className="px-5 pb-5">
        <Button
          className="w-full"
          disabled={typeof product.stock === "number" ? product.stock <= 0 : false}
          onClick={() => {
            cart.add(product.id, 1);
            toast.push({
              title: "Added to cart",
              message: `${product.brand} ${product.name} • ${formatBDT(product.priceBDT)}`,
              variant: "success",
            });
          }}
        >
          <ShoppingCart className="h-4 w-4" />
          {typeof product.stock === "number" && product.stock <= 0 ? "Out of stock" : "Add to cart"}
        </Button>
      </div>
    </motion.div>
  );
}
