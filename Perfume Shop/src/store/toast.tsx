import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../utils/cn";

export type Toast = {
  id: string;
  title: string;
  message?: string;
  variant?: "default" | "success" | "error";
};

type ToastContextValue = {
  push: (t: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

function colorByVariant(v: Toast["variant"]) {
  switch (v) {
    case "success":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-50";
    case "error":
      return "border-rose-500/30 bg-rose-500/10 text-rose-50";
    default:
      return "border-white/10 bg-white/5 text-zinc-50";
  }
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((t: Omit<Toast, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const toast: Toast = { id, variant: "default", ...t };
    setToasts((prev) => [toast, ...prev].slice(0, 4));
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 2600);
  }, []);

  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[min(420px,calc(100vw-2rem))] flex-col gap-3">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
              className={cn(
                "pointer-events-auto overflow-hidden rounded-2xl border p-4 shadow-lg backdrop-blur",
                colorByVariant(t.variant)
              )}
            >
              <div className="text-sm font-semibold tracking-tight">{t.title}</div>
              {t.message ? <div className="mt-1 text-sm text-white/75">{t.message}</div> : null}
              <div className="mt-3 h-px w-full bg-gradient-to-r from-white/20 via-white/5 to-transparent" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
