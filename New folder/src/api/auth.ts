import { apiFetch } from "./client";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  createdAt: string;
};

export async function apiRegister(input: {
  name: string;
  email: string;
  password: string;
}) {
  return apiFetch<{ token: string; user: AuthUser }>("/auth/register", {
    method: "POST",
    body: input,
  });
}

export async function apiLogin(input: { email: string; password: string }) {
  return apiFetch<{ token: string; user: AuthUser }>("/auth/login", {
    method: "POST",
    body: input,
  });
}

export async function apiMe(token: string) {
  return apiFetch<{ user: AuthUser }>("/me", { token });
}
