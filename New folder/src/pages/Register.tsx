import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Container } from "../components/Container";
import { Button } from "../components/Button";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";

function useNextPath() {
  const loc = useLocation();
  const sp = new URLSearchParams(loc.search);
  return sp.get("next") || "/";
}

export default function Register() {
  const auth = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const next = useNextPath();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => name.trim() && email.trim() && password.trim().length >= 6, [name, email, password]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-16">
        <div className="mx-auto max-w-lg rounded-3xl border border-white/10 bg-white/5 p-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-white/50">Account</div>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-white">Create account</h1>
          <p className="mt-2 text-sm text-white/70">Register to purchase and track orders.</p>

          <form
            className="mt-6 grid gap-3"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!canSubmit) return;
              setLoading(true);
              try {
                await auth.register({ name: name.trim(), email: email.trim(), password });
                toast.push({ title: "Account created", variant: "success" });
                navigate(next);
              } catch (err: any) {
                toast.push({ title: "Register failed", message: err?.message ?? "Try again", variant: "error" });
              } finally {
                setLoading(false);
              }
            }}
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              required
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Email"
              className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              required
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Password (min 6 chars)"
              className="h-11 rounded-xl border border-white/10 bg-zinc-950/40 px-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
              required
              minLength={6}
            />

            <Button disabled={!canSubmit || loading}>{loading ? "Creating..." : "Create account"}</Button>
          </form>

          <div className="mt-6 text-sm text-white/70">
            Already have an account?{" "}
            <Link className="font-semibold text-amber-200 hover:text-amber-100" to={`/login?next=${encodeURIComponent(next)}`}>
              Sign in
            </Link>
          </div>

          <div className="mt-6 text-xs text-white/45">
            Admin tip: register with the backend ADMIN_EMAIL to become admin.
          </div>
        </div>
      </Container>
    </motion.main>
  );
}
