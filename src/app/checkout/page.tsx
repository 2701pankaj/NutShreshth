import { BRAND } from "@/lib/constants";

export default function CheckoutPage() {
  return (
    <section className="container-shell py-12">
      <div className="max-w-3xl space-y-4 rounded-2xl border border-brand-gold/40 bg-white p-6">
        <h1 className="text-3xl font-semibold text-brand-dark">Checkout (No Payment Gateway)</h1>
        <p className="text-brand-dark/75">
          For now, collect delivery details and confirm orders via WhatsApp or phone. You can later plug in Razorpay/Stripe with the same flow.
        </p>
        <a
          href={`https://wa.me/${BRAND.whatsappNumber}?text=Hello%20I%20want%20to%20confirm%20my%20order%20for%20NutShreshth.`}
          className="inline-flex rounded-md bg-brand-deep px-5 py-3 font-medium text-brand-cream"
          target="_blank"
          rel="noreferrer"
        >
          Confirm Order on WhatsApp
        </a>
      </div>
    </section>
  );
}
