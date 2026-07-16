import type { Metadata } from "next";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "All Properties",
  description:
    "Browse verified houses, apartments, villas, land, and commercial property for sale and rent across Rwanda.",
};

export default function PropertiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
        {properties.length} Listings
      </p>
      <h1 className="mt-2 font-display text-3xl text-forest-dark sm:text-4xl">
        All Properties
      </h1>

      <div className="mt-8">
        <SearchBar compact />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
