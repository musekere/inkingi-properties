import Link from "next/link";
import { Home, Building2, Warehouse, Trees, Building } from "lucide-react";

const categories = [
  { label: "Houses", href: "/properties?type=House", icon: Home, count: "320+" },
  { label: "Apartments", href: "/properties?type=Apartment", icon: Building2, count: "410+" },
  { label: "Villas", href: "/properties?type=Villa", icon: Building, count: "95+" },
  { label: "Commercial", href: "/commercial", icon: Warehouse, count: "150+" },
  { label: "Land", href: "/land", icon: Trees, count: "225+" },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
        Browse
      </p>
      <h2 className="mt-2 font-display text-3xl text-forest-dark sm:text-4xl">
        Properties by Category
      </h2>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map(({ label, href, icon: Icon, count }) => (
          <Link
            key={label}
            href={href}
            className="group flex flex-col items-start gap-3 rounded-lg border border-line bg-white p-6 transition hover:border-gold hover:shadow-lg"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest/5 text-forest transition group-hover:bg-forest group-hover:text-gold-light">
              <Icon size={20} />
            </span>
            <div>
              <p className="font-display text-lg text-forest-dark">{label}</p>
              <p className="text-xs text-charcoal/50">{count} listings</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
