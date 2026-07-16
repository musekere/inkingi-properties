import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { properties } from "@/lib/mock-data";
import PropertyCard from "@/components/PropertyCard";

export default function FeaturedProperties() {
  const featured = properties.filter((p) => p.featured);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
            Handpicked
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest-dark sm:text-4xl">
            Featured Properties
          </h2>
        </div>
        <Link
          href="/properties"
          className="flex items-center gap-1 text-sm font-semibold text-forest hover:text-gold"
        >
          View all listings <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
