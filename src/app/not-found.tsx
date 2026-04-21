import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="container-shell py-20">
      <div className="space-y-4 rounded-2xl border border-brand-gold/40 bg-white p-8 text-center">
        <h1 className="text-4xl font-semibold text-brand-dark">Page not found</h1>
        <p className="text-brand-dark/75">The page you are looking for does not exist.</p>
        <Link href="/" className="inline-flex rounded-md bg-brand-deep px-5 py-3 font-medium text-brand-cream">
          Go Home
        </Link>
      </div>
    </section>
  );
}
