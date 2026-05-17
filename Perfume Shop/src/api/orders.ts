import { apiFetch } from "./client";

export type ApiOrder = {
  id: string;
  userId: string;
  createdAt: string;
  customer: { name: string; phone: string; address: string };
  items: { productId: string; qty: number; unitPriceBDT: number }[];
  totalBDT: number;
  payment: {
    method: string;
    paymentID: string;
    trxID: string;
    payerMobile: string;
  };
  status: "paid";
};

export async function apiCreateOrder(
  token: string,
  input: {
    customer: { name: string; phone: string; address: string };
    items: { productId: string; qty: number }[];
    payment: { method: string; paymentID: string; trxID: string; payerMobile: string };
  }
) {
  return apiFetch<{ order: ApiOrder }>("/orders", {
    method: "POST",
    token,
    body: input,
  });
}

export async function apiGetMyOrders(token: string) {
  return apiFetch<{ orders: ApiOrder[] }>("/orders/my", { token });
}

export async function apiGetAllOrders(token: string) {
  return apiFetch<{ orders: ApiOrder[] }>("/admin/orders", { token });
}
