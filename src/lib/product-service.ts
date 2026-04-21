import { fallbackProducts } from "@/lib/products";
import { supabase } from "@/lib/supabase";
import { Product } from "@/types";

type ProductRow = {
  id: string;
  slug: string;
  name: string;
  description: string;
  short_description: string;
  price_inr: number;
  image: string;
  category: "Cashew" | "Almonds" | "Raisins";
  in_stock: boolean;
};

const mapRowToProduct = (row: ProductRow): Product => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  description: row.description,
  shortDescription: row.short_description,
  priceInr: row.price_inr,
  image: row.image,
  category: row.category,
  inStock: row.in_stock
});

export async function getProducts(): Promise<Product[]> {
  if (!supabase) return fallbackProducts;

  const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: true });
  if (error || !data?.length) return fallbackProducts;

  return (data as ProductRow[]).map(mapRowToProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((item) => item.slug === slug) ?? null;
}
