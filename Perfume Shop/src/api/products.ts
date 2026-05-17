import { apiFetch } from "./client";
import type { Product } from "../types";

export type ApiProduct = Product & {
  stock: number;
};

export async function apiGetProducts() {
  return apiFetch<{ products: ApiProduct[] }>("/products");
}

export async function apiCreateProduct(token: string, product: Partial<ApiProduct>) {
  return apiFetch<{ product: ApiProduct }>("/products", {
    method: "POST",
    token,
    body: product,
  });
}

export async function apiUpdateProduct(token: string, id: string, patch: Partial<ApiProduct>) {
  return apiFetch<{ product: ApiProduct }>(`/products/${id}`, {
    method: "PUT",
    token,
    body: patch,
  });
}

export async function apiDeleteProduct(token: string, id: string) {
  return apiFetch<{ ok: true }>(`/products/${id}`, {
    method: "DELETE",
    token,
  });
}
