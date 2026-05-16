import { useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { LogoMark } from "./LogoMark";
import { cn } from "../utils/cn";
import { Container } from "./Container";
import { useAuth } from "../store/auth";
import { useCart } from "../store/cart";

const navItemBase =
  "rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-white/10";

export function Navbar() {
  const { totalItems } = useCart();
  const auth = useAuth();
  const [open, setOpen] = useState(false);

  const items = useMemo(
    () => [
      { to: "/", label: "Home" },
      { to: "/shop", label: "Shop" },
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
    ],
    []
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/60 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="group inline-flex items-center gap-2">
          <LogoMark className="transition-transform duration-300 group-hover:scale-[1.04]" />
          <div className="leading-tight">
            <div className="text-sm font-black tracking-tight text-white">LuxeScent</div>
            <div className="text-[11px] text-white/60">Premium Perfume Shop</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) =>
                cn(navItemBase, isActive ? "bg-white/10 text-white" : "text-white/80")
              }
            >
              {it.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {auth.user ? (
            <Link
              to="/account"
              className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 sm:inline-flex"
            >
              {auth.user.role === "admin" ? "Admin" : "Account"}
            </Link>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 sm:inline-flex"
            >
              Sign in
            </Link>
          )}
          <Link
            to="/cart"
            className={cn(
              "relative inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/10"
            )}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber-300 px-1 text-[11px] font-black text-zinc-950">
                {totalItems}
              </span>
            ) : null}
          </Link>

          <button
            className="inline-flex items-center justify-center rounded-xl p-2 text-white/90 transition hover:bg-white/10 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-white/10 bg-zinc-950/80 md:hidden"
          >
            <Container className="flex flex-col gap-1 py-3">
              {auth.user ? (
                <NavLink
                  to="/account"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      navItemBase,
                      "w-full",
                      isActive ? "bg-white/10 text-white" : "text-white/80"
                    )
                  }
                >
                  Account
                </NavLink>
              ) : (
                <NavLink
                  to="/login"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      navItemBase,
                      "w-full",
                      isActive ? "bg-white/10 text-white" : "text-white/80"
                    )
                  }
                >
                  Sign in
                </NavLink>
              )}

              {items.map((it) => (
                <NavLink
                  key={it.to}
                  to={it.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      navItemBase,
                      "w-full",
                      isActive ? "bg-white/10 text-white" : "text-white/80"
                    )
                  }
                >
                  {it.label}
                </NavLink>
              ))}
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
