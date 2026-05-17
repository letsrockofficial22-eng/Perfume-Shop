import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { ProductCard } from "../components/ProductCard";
import { featuredProducts } from "../data/products";

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-16"
    >
      <section className="relative">
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/hero-perfume.jpg"
            alt="Luxury perfume"
            className="h-[540px] w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/70 to-zinc-950" />
        </div>

        <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-100">
              <Sparkles className="h-4 w-4" /> Curated expensive perfumes • Prices in BDT
            </div>
            <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Smell like <span className="text-gradient">quiet luxury</span>.
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/75">
              Explore niche icons, ultra-premium classics, and statement fragrances—handpicked for
              performance, projection, and elegance.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/shop">
                <Button>
                  Shop perfumes <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="secondary">Why LuxeScent</Button>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { label: "Niche", value: "Curated" },
                { label: "Prices", value: "BDT" },
                { label: "Delivery", value: "Fast" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs text-white/55">{s.label}</div>
                  <div className="mt-1 text-lg font-black text-white">{s.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="relative"
          >
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-amber-400/25 via-fuchsia-500/10 to-sky-400/15 blur-2xl" />
            <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5">
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-white/80">
                  <Star className="h-4 w-4 text-amber-200" /> Today’s top picks
                </div>
                <div className="mt-2 text-2xl font-black tracking-tight text-white">
                  Best-selling luxury scents
                </div>
                <p className="mt-2 text-sm text-white/70">
                  Strong performers with unforgettable trails.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 p-6 pt-0">
                {featuredProducts.slice(0, 4).map((p) => (
                  <Link
                    key={p.id}
                    to={`/shop/${p.id}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-3 transition hover:bg-white/5"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-12 w-12 rounded-xl object-cover"
                      loading="lazy"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white/60">{p.brand}</div>
                      <div className="truncate text-sm font-black text-white group-hover:text-amber-200">
                        {p.name}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      <section className="pt-10">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
                Featured
              </div>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
                Expensive perfumes people actually notice
              </h2>
            </div>
            <Link to="/shop" className="hidden text-sm font-semibold text-amber-200 hover:text-amber-100 sm:block">
              View all
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.slice(0, 6).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="mt-7 sm:hidden">
            <Link to="/shop">
              <Button className="w-full" variant="secondary">
                View all perfumes <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </motion.main>
  );
}
