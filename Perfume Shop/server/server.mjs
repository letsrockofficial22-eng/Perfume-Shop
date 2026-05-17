import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { loadDB, saveDB, makeId } from "./db.mjs";

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(
  cors({
    origin: true,
  })
);

const PORT = Number(process.env.PORT || 8787);
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@luxescent.local";

function signToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role, email: user.email },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Missing token" });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.auth = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

function adminRequired(req, res, next) {
  if (req.auth?.role !== "admin") return res.status(403).json({ error: "Admin only" });
  return next();
}

function publicUser(u) {
  return { id: u.id, name: u.name, email: u.email, role: u.role, createdAt: u.createdAt };
}

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "luxescent-api" });
});

// Auth
app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: "Missing fields" });

  const db = loadDB();
  const exists = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (exists) return res.status(409).json({ error: "Email already used" });

  const role = String(email).toLowerCase() === String(ADMIN_EMAIL).toLowerCase() ? "admin" : "user";
  const passwordHash = await bcrypt.hash(String(password), 10);

  const user = {
    id: makeId("usr_"),
    name: String(name),
    email: String(email).toLowerCase(),
    passwordHash,
    role,
    createdAt: new Date().toISOString(),
  };

  db.users.push(user);
  saveDB(db);

  const token = signToken(user);
  res.json({ token, user: publicUser(user) });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Missing fields" });

  const db = loadDB();
  const user = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (!user) return res.status(401).json({ error: "Invalid email or password" });

  const ok = await bcrypt.compare(String(password), String(user.passwordHash));
  if (!ok) return res.status(401).json({ error: "Invalid email or password" });

  const token = signToken(user);
  res.json({ token, user: publicUser(user) });
});

app.get("/api/me", authRequired, (req, res) => {
  const db = loadDB();
  const user = db.users.find((u) => u.id === req.auth.sub);
  if (!user) return res.status(401).json({ error: "Not found" });
  res.json({ user: publicUser(user) });
});

// Products
app.get("/api/products", (req, res) => {
  const db = loadDB();
  res.json({ products: db.products });
});

app.get("/api/products/:id", (req, res) => {
  const db = loadDB();
  const p = db.products.find((x) => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: "Not found" });
  res.json({ product: p });
});

app.post("/api/products", authRequired, adminRequired, (req, res) => {
  const db = loadDB();
  const input = req.body || {};

  if (!input.name || !input.brand || !input.priceBDT) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const product = {
    id: input.id || makeId("prd_"),
    name: String(input.name),
    brand: String(input.brand),
    concentration: String(input.concentration || "EDP"),
    sizeMl: Number(input.sizeMl || 100),
    priceBDT: Number(input.priceBDT),
    stock: Number.isFinite(Number(input.stock)) ? Number(input.stock) : 0,
    gender: String(input.gender || "Unisex"),
    notes: Array.isArray(input.notes) ? input.notes.map(String) : [],
    description: String(input.description || ""),
    image: String(input.image || "/images/products/aventus.png"),
    featured: Boolean(input.featured),
    year: input.year ? Number(input.year) : undefined,
  };

  db.products.unshift(product);
  saveDB(db);
  res.status(201).json({ product });
});

app.put("/api/products/:id", authRequired, adminRequired, (req, res) => {
  const db = loadDB();
  const idx = db.products.findIndex((x) => x.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Not found" });

  const prev = db.products[idx];
  const input = req.body || {};
  const next = {
    ...prev,
    ...input,
    priceBDT: input.priceBDT !== undefined ? Number(input.priceBDT) : prev.priceBDT,
    stock: input.stock !== undefined ? Number(input.stock) : prev.stock,
    sizeMl: input.sizeMl !== undefined ? Number(input.sizeMl) : prev.sizeMl,
  };

  db.products[idx] = next;
  saveDB(db);
  res.json({ product: next });
});

app.delete("/api/products/:id", authRequired, adminRequired, (req, res) => {
  const db = loadDB();
  const before = db.products.length;
  db.products = db.products.filter((x) => x.id !== req.params.id);
  if (db.products.length === before) return res.status(404).json({ error: "Not found" });
  saveDB(db);
  res.json({ ok: true });
});

// Orders
app.post("/api/orders", authRequired, (req, res) => {
  const { customer, items, payment } = req.body || {};
  if (!customer?.name || !customer?.phone || !customer?.address) {
    return res.status(400).json({ error: "Missing customer info" });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Missing items" });
  }

  const db = loadDB();

  // stock validation
  for (const it of items) {
    const p = db.products.find((x) => x.id === it.productId);
    if (!p) return res.status(400).json({ error: `Invalid product: ${it.productId}` });
    const qty = Number(it.qty || 0);
    if (qty < 1) return res.status(400).json({ error: "Invalid quantity" });
    if (Number(p.stock || 0) < qty) {
      return res.status(409).json({ error: `Out of stock: ${p.brand} ${p.name}` });
    }
  }

  let totalBDT = 0;
  const normalizedItems = items.map((it) => {
    const p = db.products.find((x) => x.id === it.productId);
    const qty = Number(it.qty);
    const unitPriceBDT = Number(p.priceBDT);
    totalBDT += unitPriceBDT * qty;
    return { productId: p.id, qty, unitPriceBDT };
  });

  // reduce stock
  for (const it of normalizedItems) {
    const idx = db.products.findIndex((x) => x.id === it.productId);
    db.products[idx].stock = Number(db.products[idx].stock || 0) - it.qty;
  }

  const order = {
    id: makeId("ord_"),
    userId: req.auth.sub,
    createdAt: new Date().toISOString(),
    customer: {
      name: String(customer.name),
      phone: String(customer.phone),
      address: String(customer.address),
    },
    items: normalizedItems,
    totalBDT,
    payment: {
      method: String(payment?.method || "unknown"),
      paymentID: String(payment?.paymentID || ""),
      trxID: String(payment?.trxID || ""),
      payerMobile: String(payment?.payerMobile || ""),
    },
    status: "paid",
  };

  db.orders.unshift(order);
  saveDB(db);

  res.status(201).json({ order });
});

app.get("/api/orders/my", authRequired, (req, res) => {
  const db = loadDB();
  const list = db.orders.filter((o) => o.userId === req.auth.sub);
  res.json({ orders: list });
});

app.get("/api/admin/orders", authRequired, adminRequired, (req, res) => {
  const db = loadDB();
  res.json({ orders: db.orders });
});

app.listen(PORT, () => {
  console.log(`LuxeScent backend running on http://localhost:${PORT}`);
  console.log(`Admin email (register with this to become admin): ${ADMIN_EMAIL}`);
});
