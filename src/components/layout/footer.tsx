import { BRAND } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-gold/30 bg-brand-dark py-8 text-brand-cream">
      <div className="container-shell flex flex-col justify-between gap-4 md:flex-row">
        <div>
          <p className="text-lg font-semibold">{BRAND.name}</p>
          <p className="text-sm text-brand-cream/80">{BRAND.tagline}</p>
        </div>
        <p className="text-sm text-brand-cream/80">Copyright {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
