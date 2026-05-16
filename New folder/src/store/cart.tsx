import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import type { CartLine } from "../types";

type CartState = {
  lines: CartLine[];
};

type CartAction =
  | { type: "ADD"; productId: string; qty?: number }
  | { type: "REMOVE"; productId: string }
  | { type: "SET_QTY"; productId: string; qty: number }
  | { type: "CLEAR" };

const STORAGE_KEY = "luxeScent.cart.v1";

function clampQty(qty: number) {
  if (!Number.isFinite(qty)) return 1;
  return Math.max(1, Math.min(99, Math.round(qty)));
}

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const qtyToAdd = clampQty(action.qty ?? 1);
      const existing = state.lines.find((l) => l.productId === action.productId);
      if (!existing) {
        return { lines: [...state.lines, { productId: action.productId, qty: qtyToAdd }] };
      }
      return {
        lines: state.lines.map((l) =>
          l.productId === action.productId ? { ...l, qty: clampQty(l.qty + qtyToAdd) } : l
        ),
      };
    }
    case "REMOVE":
      return { lines: state.lines.filter((l) => l.productId !== action.productId) };
    case "SET_QTY":
      return {
        lines: state.lines.map((l) =>
          l.productId === action.productId ? { ...l, qty: clampQty(action.qty) } : l
        ),
      };
    case "CLEAR":
      return { lines: [] };
    default:
      return state;
  }
}

function loadInitialState(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lines: [] };
    const parsed = JSON.parse(raw) as CartState;
    if (!parsed?.lines || !Array.isArray(parsed.lines)) return { lines: [] };
    return {
      lines: parsed.lines
        .filter((l) => typeof l?.productId === "string" && typeof l?.qty === "number")
        .map((l) => ({ productId: l.productId, qty: clampQty(l.qty) })),
    };
  } catch {
    return { lines: [] };
  }
}

type CartContextValue = {
  lines: CartLine[];
  add: (productId: string, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
  totalItems: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const totalItems = useMemo(
    () => state.lines.reduce((sum, l) => sum + l.qty, 0),
    [state.lines]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      lines: state.lines,
      add: (productId, qty) => dispatch({ type: "ADD", productId, qty }),
      remove: (productId) => dispatch({ type: "REMOVE", productId }),
      setQty: (productId, qty) => dispatch({ type: "SET_QTY", productId, qty }),
      clear: () => dispatch({ type: "CLEAR" }),
      totalItems,
    }),
    [state.lines, totalItems]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
