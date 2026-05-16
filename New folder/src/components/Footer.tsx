import { Link } from "react-router-dom";
import { Container } from "./Container";
import { LogoMark } from "./LogoMark";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-zinc-950/40">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <LogoMark className="h-10 w-10" />
            <div>
              <div className="text-lg font-black tracking-tight text-white">LuxeScent</div>
              <div className="text-[11px] text-white/55">Premium Perfume Shop</div>
            </div>
          </div>
          <p className="mt-3 max-w-sm text-sm text-white/70">
            Premium, niche, and ultra-luxury perfumes—curated for the bold. Prices are shown in
            BDT.
          </p>
        </div>

        <div className="grid gap-2 text-sm">
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
            Explore
          </div>
          <Link className="text-white/75 hover:text-white" to="/shop">
            Shop all perfumes
          </Link>
          <Link className="text-white/75 hover:text-white" to="/about">
            About
          </Link>
          <Link className="text-white/75 hover:text-white" to="/contact">
            Contact
          </Link>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50">
            Newsletter
          </div>
          <p className="mt-2 text-sm text-white/70">
            Get new arrivals, limited drops, and exclusive offers.
          </p>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <input
              className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              placeholder="Email address"
              type="email"
              required
            />
            <button className="h-11 rounded-xl bg-amber-300 px-4 text-sm font-black text-zinc-950">
              Join
            </button>
          </form>
          <div className="mt-3 text-xs text-white/45">© {new Date().getFullYear()} LuxeScent.</div>
        </div>
      </Container>
    </footer>
  );
}
