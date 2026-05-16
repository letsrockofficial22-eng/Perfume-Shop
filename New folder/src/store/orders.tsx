import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import type { CartLine } from "../types";
import { products } from "../data/products";

export type OrderItem = {
  productId: string;
  qty: number;
  unitPriceBDT: number;
};

export type Order = {
  id: string;
  createdAt: string;
  customer: {
    name: string;
    phone: string;
    address: string;
  };
  items: OrderItem[];
  totalBDT: number;
  payment: {
    method: "bKash (Demo)";
    paymentID: string;
    trxID: string;
    payerMobile: string;
  };
  status: "paid";
};

type OrdersState = {
  orders: Order[];
};

type OrdersAction =
  | { type: "ADD"; order: Order }
  | { type: "CLEAR" };

const STORAGE_KEY = "luxeScent.orders.v1";

function reducer(state: OrdersState, action: OrdersAction): OrdersState {
  switch (action.type) {
    case "ADD":
      return { orders: [action.order, ...state.orders] };
    case "CLEAR":
      return { orders: [] };
    default:
      return state;
  }
}

function loadInitialState(): OrdersState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { orders: [] };
    const parsed = JSON.parse(raw) as OrdersState;
    if (!parsed?.orders || !Array.isArray(parsed.orders)) return { orders: [] };
    return {
      orders: parsed.orders.filter((o) => o && typeof o.id === "string" && Array.isArray(o.items)),
    };
  } catch {
    return { orders: [] };
  }
}

function makeId(prefix: string) {
  return `${prefix}${Math.random().toString(16).slice(2, 10).toUpperCase()}`;
}

export function computeCartTotalBDT(lines: CartLine[]) {
  return lines.reduce((sum, l) => {
    const p = products.find((x) => x.id === l.productId);
    if (!p) return sum;
    return sum + p.priceBDT * l.qty;
  }, 0);
}

export function cartLinesToOrderItems(lines: CartLine[]): OrderItem[] {
  return lines
    .map((l) => {
      const p = products.find((x) => x.id === l.productId);
      if (!p) return null;
      return { productId: l.productId, qty: l.qty, unitPriceBDT: p.priceBDT };
    })
    .filter(Boolean) as OrderItem[];
}

type OrdersContextValue = {
  orders: Order[];
  addPaidOrder: (input: {
    customer: Order["customer"];
    items: OrderItem[];
    totalBDT: number;
    payment: Order["payment"];
  }) => Order;
  clearAll: () => void;
};

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const value = useMemo<OrdersContextValue>(
    () => ({
      orders: state.orders,
      addPaidOrder: ({ customer, items, totalBDT, payment }) => {
        const order: Order = {
          id: makeId("ORDER-"),
          createdAt: new Date().toISOString(),
          customer,
          items,
          totalBDT,
          payment,
          status: "paid",
        };
        dispatch({ type: "ADD", order });
        return order;
      },
      clearAll: () => dispatch({ type: "CLEAR" }),
    }),
    [state.orders]
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within OrdersProvider");
  return ctx;
}
