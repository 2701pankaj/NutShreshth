import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-brand-gold/30 bg-white shadow-sm">
      <div className="relative h-48 w-full">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="space-y-3 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-deep/70">{product.category}</p>
        <h3 className="text-lg font-semibold text-brand-dark">{product.name}</h3>
        <p className="text-sm text-brand-dark/75">{product.shortDescription}</p>
        <div className="flex items-center justify-between">
          <p className="font-bold text-brand-deep">INR {product.priceInr}</p>
          <Link href={`/products/${product.slug}`} className="rounded-md bg-brand-deep px-3 py-2 text-sm text-brand-cream transition hover:bg-brand-dark">
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
