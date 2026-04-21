import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/product-service";
import { BRAND } from "@/lib/constants";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const whatsappMessage = encodeURIComponent(
    `Hello ${BRAND.name}, I want to place an order for ${product.name}. Please share availability and delivery details.`
  );
  const whatsappLink = `https://wa.me/${BRAND.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="container-shell grid gap-10 py-12 md:grid-cols-2">
      <div className="relative h-[400px] overflow-hidden rounded-2xl border border-brand-gold/40">
        <Image src={product.image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-brand-deep/70">{product.category}</p>
        <h1 className="text-4xl font-semibold text-brand-dark">{product.name}</h1>
        <p className="text-brand-dark/75">{product.description}</p>
        <p className="text-2xl font-bold text-brand-deep">INR {product.priceInr}</p>
        <div className="flex gap-3">
          <Link href={whatsappLink} target="_blank" className="rounded-md bg-brand-deep px-5 py-3 font-medium text-brand-cream">
            Order on WhatsApp
          </Link>
          <Link href="/cart" className="rounded-md border border-brand-deep px-5 py-3 font-medium text-brand-deep">
            Add to Cart (Demo)
          </Link>
        </div>
      </div>
    </section>
  );
}
