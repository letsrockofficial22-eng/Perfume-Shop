import { motion } from "framer-motion";
import { Container } from "../components/Container";
import { Badge } from "../components/Badge";

export default function About() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-10">
        <div className="text-xs font-semibold uppercase tracking-widest text-white/50">About</div>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
          A perfume shop built for luxury lovers
        </h1>
        <p className="mt-4 max-w-3xl text-white/70">
          LuxeScent is a curated showcase of expensive, high-performance fragrances—from niche
          incense powerhouses to fresh icons and ultra-premium parfums. We focus on the kind of
          scents that feel tailored, refined, and unforgettable.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Curated collection",
              text: "Only premium and high-end bottles—no clutter.",
            },
            {
              title: "Clear pricing",
              text: "Every product price is displayed in BDT.",
            },
            {
              title: "Modern UI",
              text: "Responsive layout with smooth animations.",
            },
          ].map((c) => (
            <div key={c.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-lg font-black text-white">{c.title}</div>
              <p className="mt-2 text-sm text-white/70">{c.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge>Premium</Badge>
                <Badge>Responsive</Badge>
                <Badge>Animated</Badge>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="text-xl font-black text-white">Disclaimer</div>
          <p className="mt-2 text-sm text-white/70">
            This website is a demo storefront UI. Product names are used for demonstration and do
            not imply official affiliation. For an actual store, connect real inventory, shipping,
            and payment.
          </p>
        </div>
      </Container>
    </motion.main>
  );
}
