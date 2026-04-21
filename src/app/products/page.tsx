import { ProductCard } from "@/components/products/product-card";
import { SectionTitle } from "@/components/shared/section-title";
import { getProducts } from "@/lib/product-service";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section className="container-shell space-y-8 py-12">
      <SectionTitle eyebrow="Catalog" title="All Products" subtitle="Premium dry fruits curated for quality, gifting, and daily nutrition." />
      <div className="grid gap-5 md:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
