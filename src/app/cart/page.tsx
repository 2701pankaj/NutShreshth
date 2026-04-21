import Link from "next/link";

export default function CartPage() {
  return (
    <section className="container-shell py-12">
      <div className="max-w-3xl space-y-4 rounded-2xl border border-brand-gold/40 bg-white p-6">
        <h1 className="text-3xl font-semibold text-brand-dark">Cart (Starter)</h1>
        <p className="text-brand-dark/75">
          Cart and checkout are intentionally lightweight for phase 1. You can store cart in local storage now, then move to Supabase auth-based cart
          in phase 2.
        </p>
        <Link href="/checkout" className="inline-flex rounded-md bg-brand-deep px-5 py-3 font-medium text-brand-cream">
          Continue to Checkout
        </Link>
      </div>
    </section>
  );
}
