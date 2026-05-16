import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { Container } from "../components/Container";
import { ProductCard } from "../components/ProductCard";
import { Badge } from "../components/Badge";
import { useApiProducts } from "../hooks/useApiProducts";
import type { Gender } from "../types";

type Sort = "featured" | "price_desc" | "price_asc" | "brand";

export default function Shop() {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState<string | "all">("all");
  const [gender, setGender] = useState<Gender | "all">("all");
  const [sort, setSort] = useState<Sort>("featured");

  const { products } = useApiProducts();

  const brandOptions = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.brand))).sort();
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let list = products.filter((p) => {
      if (brand !== "all" && p.brand !== brand) return false;
      if (gender !== "all" && p.gender !== gender) return false;
      if (!q) return true;
      const hay = `${p.brand} ${p.name} ${p.notes.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    switch (sort) {
      case "featured":
        list = list
          .slice()
          .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
        break;
      case "price_desc":
        list = list.slice().sort((a, b) => b.priceBDT - a.priceBDT);
        break;
      case "price_asc":
        list = list.slice().sort((a, b) => a.priceBDT - b.priceBDT);
        break;
      case "brand":
        list = list.slice().sort((a, b) => `${a.brand} ${a.name}`.localeCompare(`${b.brand} ${b.name}`));
        break;
    }

    return list;
  }, [query, brand, gender, sort, products]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
              Shop
            </div>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
              All expensive perfumes
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-white/70">
              Search by brand, notes, and vibe. Prices are shown in Bangladeshi Taka (BDT).
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Creed, Oud, Rose..."
                className="h-11 w-full min-w-[260px] rounded-xl border border-white/10 bg-white/5 pl-10 pr-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80">
              <SlidersHorizontal className="h-4 w-4" /> {filtered.length} items
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 md:grid-cols-3">
          <label className="grid gap-2">
            <span className="text-xs font-semibold text-white/60">Brand</span>
            <select
              className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              value={brand}
              onChange={(e) => setBrand(e.target.value as any)}
            >
              <option value="all">All brands</option>
              {brandOptions.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-xs font-semibold text-white/60">Gender</span>
            <select
              className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              value={gender}
              onChange={(e) => setGender(e.target.value as any)}
            >
              <option value="all">All</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Unisex">Unisex</option>
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-xs font-semibold text-white/60">Sort</span>
            <select
              className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              <option value="featured">Featured first</option>
              <option value="price_desc">Price: high to low</option>
              <option value="price_asc">Price: low to high</option>
              <option value="brand">Brand A–Z</option>
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {brand !== "all" ? (
            <button className="text-left" onClick={() => setBrand("all")}> 
              <Badge className="border-amber-400/30 bg-amber-400/10 text-amber-100">Brand: {brand} ✕</Badge>
            </button>
          ) : null}
          {gender !== "all" ? (
            <button className="text-left" onClick={() => setGender("all")}> 
              <Badge className="border-amber-400/30 bg-amber-400/10 text-amber-100">Gender: {gender} ✕</Badge>
            </button>
          ) : null}
          {query.trim() ? (
            <button className="text-left" onClick={() => setQuery("")}> 
              <Badge className="border-amber-400/30 bg-amber-400/10 text-amber-100">Search: {query.trim()} ✕</Badge>
            </button>
          ) : null}
        </div>

        <motion.div
          layout
          className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </motion.div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/70">
            No perfumes found. Try a different search or clear filters.
          </div>
        ) : null}
      </Container>
    </motion.main>
  );
}
