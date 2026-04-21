import { BRAND } from "@/lib/constants";

export default function ContactPage() {
  return (
    <section className="container-shell py-12">
      <div className="max-w-2xl space-y-4 rounded-2xl border border-brand-gold/40 bg-white p-6">
        <h1 className="text-3xl font-semibold text-brand-dark">Contact</h1>
        <p className="text-brand-dark/75">For wholesale, gifting, and direct orders, connect with us on WhatsApp.</p>
        <a
          href={`https://wa.me/${BRAND.whatsappNumber}`}
          target="_blank"
          className="inline-flex rounded-md bg-brand-deep px-5 py-3 font-medium text-brand-cream"
          rel="noreferrer"
        >
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
