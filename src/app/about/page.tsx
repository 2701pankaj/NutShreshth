import Image from "next/image";
import { SectionTitle } from "@/components/shared/section-title";

export default function AboutPage() {
  return (
    <section className="container-shell grid gap-8 py-12 md:grid-cols-2">
      <div className="space-y-4">
        <SectionTitle title="About NutShreshth" subtitle="A premium dry fruit brand focused on quality, freshness, and gifting-ready presentation." />
        <p className="text-brand-dark/80">
          NutShreshth is crafted for customers who value purity and premium taste. This website is structured for scale so you can add categories,
          offers, customer accounts, and online payments in upcoming phases.
        </p>
      </div>
      <div className="relative h-80 overflow-hidden rounded-2xl border border-brand-gold/40">
        <Image src="/images/brand-kit.png" alt="NutShreshth packaging" fill className="object-cover" />
      </div>
    </section>
  );
}
