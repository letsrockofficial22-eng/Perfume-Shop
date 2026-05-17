export type Gender = "Men" | "Women" | "Unisex";
export type Concentration = "EDT" | "EDP" | "Parfum" | "Extrait";

export type Product = {
  id: string;
  name: string;
  brand: string;
  concentration: Concentration;
  sizeMl: number;
  priceBDT: number;
  stock?: number;
  gender: Gender;
  notes: string[];
  description: string;
  year?: number;
  featured?: boolean;
  image: string;
};

export type CartLine = {
  productId: string;
  qty: number;
};
