import Link from "next/link";
import { BRAND } from "@/lib/constants";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Orders", href: "/orders" }
];

export function Header() {
  return (
    <header className="border-b border-brand-gold/25 bg-brand-deep text-brand-cream">
      <div className="container-shell flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-semibold tracking-wide">
          {BRAND.name}
        </Link>
        <nav className="flex gap-4 text-sm md:gap-7">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-brand-gold">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
