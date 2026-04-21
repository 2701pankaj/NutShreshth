export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  priceInr: number;
  image: string;
  category: "Cashew" | "Almonds" | "Raisins";
  inStock: boolean;
};
