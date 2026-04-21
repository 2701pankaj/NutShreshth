import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { SectionTitle } from "@/components/shared/section-title";
import { BRAND } from "@/lib/constants";
import { getProducts } from "@/lib/product-service";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="space-y-16 pb-14">
      <section className="bg-brand-deep text-brand-cream">
        <div className="container-shell grid items-center gap-8 py-14 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-gold">Premium Dry Fruits</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{BRAND.name}</h1>
            <p className="text-lg text-brand-cream/85">{BRAND.tagline}</p>
            <div className="flex gap-3">
              <Link href="/products" className="rounded-md bg-brand-gold px-4 py-2 font-medium text-brand-dark">
                Shop Products
              </Link>
              <Link href="/contact" className="rounded-md border border-brand-gold px-4 py-2 font-medium text-brand-gold">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="relative h-80 overflow-hidden rounded-2xl border border-brand-gold/30">
            <Image src="/images/hero-primary.png" alt="NutShreshth hero logo" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="container-shell space-y-6">
        <SectionTitle title="Featured Products" subtitle="Start with our core selection: cashew, almonds, and raisins. Ready for a scalable catalog as you grow." />
        <div className="grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
