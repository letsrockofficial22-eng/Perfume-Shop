import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const DB_PATH = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.resolve(process.cwd(), "server", "db.json");

export function makeId(prefix = "") {
  const id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
  return prefix ? `${prefix}${id}` : id;
}

function ensureDir() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

export function defaultProducts() {
  // Seed with the same luxury perfumes used by the frontend.
  const base = [
    {
      id: "creed-aventus-100",
      name: "Aventus",
      brand: "Creed",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 52000,
      gender: "Men",
      notes: ["Pineapple", "Bergamot", "Birch", "Musk"],
      description:
        "An iconic power-fragrance with bright fruits and smoky woods. Built for presence—fresh up top, confident in the dry-down.",
      year: 2010,
      featured: true,
      image: "/images/products/aventus.png",
      stock: 12,
    },
    {
      id: "mfk-baccarat-rouge-540-extrait-70",
      name: "Baccarat Rouge 540 Extrait",
      brand: "Maison Francis Kurkdjian",
      concentration: "Extrait",
      sizeMl: 70,
      priceBDT: 88000,
      gender: "Unisex",
      notes: ["Saffron", "Amberwood", "Jasmine", "Resin"],
      description:
        "A luminous, addictive extrait—sweet amber, radiant woods, and a signature airy trail that turns heads.",
      featured: true,
      image: "/images/products/baccarat.png",
      stock: 10,
    },
    {
      id: "clive-christian-no1-50",
      name: "No. 1 (Masculine)",
      brand: "Clive Christian",
      concentration: "Parfum",
      sizeMl: 50,
      priceBDT: 245000,
      gender: "Men",
      notes: ["Cardamom", "Sandalwood", "Vetiver", "Amber"],
      description:
        "Ultra-premium perfumery with regal depth—spices, creamy woods, and a long, luxurious finish.",
      featured: true,
      image: "/images/products/clive-no1.png",
      stock: 4,
    },
    {
      id: "roja-elysium-parfum-cologne-100",
      name: "Elysium Parfum Cologne",
      brand: "Roja Parfums",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 65000,
      gender: "Men",
      notes: ["Grapefruit", "Juniper", "Vetiver", "Ambergris"],
      description:
        "A crisp, modern citrus-aromatic with expensive freshness. Clean, bright, and unmistakably niche.",
      image: "/images/products/aventus.png",
      stock: 9,
    },
    {
      id: "tom-ford-oud-wood-100",
      name: "Oud Wood",
      brand: "Tom Ford",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 62000,
      gender: "Unisex",
      notes: ["Oud", "Sandalwood", "Cardamom", "Amber"],
      description:
        "Smooth, refined oud with warm spice and creamy woods—quiet luxury for day or night.",
      featured: true,
      image: "/images/products/tom-ford-oud.png",
      stock: 8,
    },
    {
      id: "tom-ford-tobacco-vanille-100",
      name: "Tobacco Vanille",
      brand: "Tom Ford",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 68000,
      gender: "Unisex",
      notes: ["Tobacco", "Vanilla", "Cacao", "Dried fruits"],
      description:
        "Rich tobacco leaf wrapped in gourmand vanilla—bold, cozy, and extremely long-lasting.",
      image: "/images/products/tom-ford-oud.png",
      stock: 7,
    },
    {
      id: "dior-sauvage-elixir-60",
      name: "Sauvage Elixir",
      brand: "Dior",
      concentration: "Parfum",
      sizeMl: 60,
      priceBDT: 33000,
      gender: "Men",
      notes: ["Cinnamon", "Lavender", "Licorice", "Woods"],
      description:
        "A concentrated, spicy take on a modern classic—intense, refined, and built for projection.",
      image: "/images/products/aventus.png",
      stock: 14,
    },
    {
      id: "chanel-bleu-parfum-100",
      name: "Bleu de Chanel",
      brand: "Chanel",
      concentration: "Parfum",
      sizeMl: 100,
      priceBDT: 42000,
      gender: "Men",
      notes: ["Citrus", "Incense", "Sandalwood", "Amber"],
      description:
        "Elegant freshness with a smooth incense-wood base. A premium signature for every occasion.",
      image: "/images/products/aventus.png",
      stock: 11,
    },
    {
      id: "amouage-interlude-man-100",
      name: "Interlude Man",
      brand: "Amouage",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 72000,
      gender: "Men",
      notes: ["Oregano", "Incense", "Amber", "Leather"],
      description:
        "Smoky incense and resinous amber with serious depth. Powerful, artistic, unforgettable.",
      featured: true,
      image: "/images/products/amouage-interlude.png",
      stock: 6,
    },
    {
      id: "xerjoff-naxos-100",
      name: "Naxos",
      brand: "Xerjoff",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 98000,
      gender: "Unisex",
      notes: ["Honey", "Tobacco", "Lavender", "Citrus"],
      description:
        "Italian luxury with honeyed tobacco and aromatic freshness—smooth, rich, and very premium.",
      featured: true,
      image: "/images/products/xerjoff-naxos.png",
      stock: 5,
    },
    {
      id: "kilian-black-phantom-50",
      name: "Black Phantom",
      brand: "By Kilian",
      concentration: "EDP",
      sizeMl: 50,
      priceBDT: 82000,
      gender: "Unisex",
      notes: ["Rum", "Coffee", "Dark chocolate", "Sandalwood"],
      description:
        "A decadent gourmand with rum, coffee, and cocoa. Dark, sweet, and dangerously addictive.",
      image: "/images/products/baccarat.png",
      stock: 8,
    },
    {
      id: "le-labo-santal-33-100",
      name: "Santal 33",
      brand: "Le Labo",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 61000,
      gender: "Unisex",
      notes: ["Sandalwood", "Cardamom", "Leather", "Iris"],
      description:
        "Minimalist cool—dry woods, soft leather, and a clean, modern vibe that wears effortlessly.",
      image: "/images/products/tom-ford-oud.png",
      stock: 9,
    },
    {
      id: "byredo-gypsy-water-100",
      name: "Gypsy Water",
      brand: "Byredo",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 56000,
      gender: "Unisex",
      notes: ["Bergamot", "Juniper", "Incense", "Vanilla"],
      description:
        "Airy woods and soft vanilla with a clean incense sparkle—easy luxury with niche character.",
      image: "/images/products/aventus.png",
      stock: 10,
    },
    {
      id: "penhaligons-halfeti-100",
      name: "Halfeti",
      brand: "Penhaligon's",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 69000,
      gender: "Unisex",
      notes: ["Rose", "Saffron", "Oud", "Spices"],
      description:
        "A rich rose-oud with warm spices—opulent and smooth, perfect for evenings and events.",
      image: "/images/products/baccarat.png",
      stock: 7,
    },
    {
      id: "mfk-oud-satin-mood-70",
      name: "Oud Satin Mood",
      brand: "Maison Francis Kurkdjian",
      concentration: "EDP",
      sizeMl: 70,
      priceBDT: 92000,
      gender: "Unisex",
      notes: ["Oud", "Rose", "Violet", "Vanilla"],
      description:
        "Silky rose and violet over a plush oud base. Dense, elegant, and incredibly sensual.",
      image: "/images/products/baccarat.png",
      stock: 6,
    },
    {
      id: "maison-dior-ambre-nuit-125",
      name: "Ambre Nuit",
      brand: "Maison Dior",
      concentration: "EDP",
      sizeMl: 125,
      priceBDT: 115000,
      gender: "Unisex",
      notes: ["Amber", "Rose", "Spices", "Woods"],
      description:
        "A refined amber-rose with smooth warmth and quiet elegance—high couture in a bottle.",
      image: "/images/products/clive-no1.png",
      stock: 3,
    },
    {
      id: "creed-green-irish-tweed-100",
      name: "Green Irish Tweed",
      brand: "Creed",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 54000,
      gender: "Men",
      notes: ["Lemon verbena", "Violet leaf", "Ambergris", "Sandalwood"],
      description:
        "A classic fresh-green masterpiece—polished, crisp, and timelessly expensive.",
      image: "/images/products/aventus.png",
      stock: 10,
    },
    {
      id: "frederic-malle-portrait-of-a-lady-100",
      name: "Portrait of a Lady",
      brand: "Frédéric Malle",
      concentration: "EDP",
      sizeMl: 100,
      priceBDT: 99000,
      gender: "Unisex",
      notes: ["Rose", "Patchouli", "Incense", "Blackcurrant"],
      description:
        "A dramatic rose-patchouli with incense depth—rich, bold, and incredibly sophisticated.",
      image: "/images/products/clive-no1.png",
      stock: 5,
    },
  ];

  return base;
}

export function loadDB() {
  ensureDir();
  if (!fs.existsSync(DB_PATH)) {
    const initial = {
      users: [],
      products: defaultProducts(),
      orders: [],
      createdAt: new Date().toISOString(),
      version: 1,
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  const db = JSON.parse(raw);
  db.users ||= [];
  db.products ||= [];
  db.orders ||= [];
  return db;
}

export function saveDB(db) {
  ensureDir();
  const tmp = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf-8");
  fs.renameSync(tmp, DB_PATH);
}
