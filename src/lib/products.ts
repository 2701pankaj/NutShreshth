import { Product } from "@/types";

export const fallbackProducts: Product[] = [
  {
    id: "1",
    slug: "premium-cashew",
    name: "Premium Cashew",
    shortDescription: "Whole, rich and crunchy handpicked cashews.",
    description: "Our premium cashews are selected for size, taste, and freshness. Perfect for gifting and daily snacking.",
    priceInr: 499,
    image: "/images/brand-kit.png",
    category: "Cashew",
    inStock: true
  },
  {
    id: "2",
    slug: "royal-almonds",
    name: "Royal Almonds",
    shortDescription: "Nutrient-rich almonds with natural crunch.",
    description: "High-quality almonds packed with healthy fats and protein. Ideal for breakfast bowls and healthy snacking.",
    priceInr: 599,
    image: "/images/brand-kit.png",
    category: "Almonds",
    inStock: true
  },
  {
    id: "3",
    slug: "golden-raisins",
    name: "Golden Raisins",
    shortDescription: "Naturally sweet and soft dry raisins.",
    description: "Carefully sourced raisins with rich sweetness and clean finish. Great for desserts, trail mix, and everyday use.",
    priceInr: 349,
    image: "/images/brand-kit.png",
    category: "Raisins",
    inStock: true
  }
];
