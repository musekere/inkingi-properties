import { properties } from "@/lib/mock-data";
import PropertyCard from "@/components/PropertyCard";

export default function LatestListings() {
  const latest = [...properties].slice(0, 4);

  return (
    <section className="bg-ivory-dim py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
          Just Listed
        </p>
        <h2 className="mt-2 font-display text-3xl text-forest-dark sm:text-4xl">
          Latest Listings
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
