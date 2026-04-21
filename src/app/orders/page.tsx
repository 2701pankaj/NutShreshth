export default function OrdersPage() {
  return (
    <section className="container-shell py-12">
      <div className="max-w-3xl space-y-4 rounded-2xl border border-brand-gold/40 bg-white p-6">
        <h1 className="text-3xl font-semibold text-brand-dark">Orders</h1>
        <p className="text-brand-dark/75">
          In phase 1, orders can be created manually through WhatsApp and stored in Supabase. Add customer login and live order tracking in phase 2.
        </p>
      </div>
    </section>
  );
}
