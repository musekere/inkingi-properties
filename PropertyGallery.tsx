import Link from "next/link";
import Image from "next/image";
import { BedDouble, Bath, Car, Maximize, MapPin } from "lucide-react";
import { Property, formatPrice } from "@/lib/mock-data";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group block overflow-hidden rounded-lg border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/10"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-forest px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-ivory">
          For {property.purpose}
        </span>
        {property.status !== "Available" && (
          <span className="absolute right-3 top-3 rounded-full bg-charcoal/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-ivory">
            {property.status}
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="font-mono text-xs text-gold">
          {formatPrice(property.price, property.currency)}
          {property.purpose === "Rent" ? " / month" : ""}
        </p>
        <h3 className="mt-1 font-display text-lg text-forest-dark group-hover:text-forest">
          {property.title}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-charcoal/60">
          <MapPin size={14} className="text-sage" />
          {property.sector}, {property.district}
        </p>
        <div className="mt-4 flex items-center gap-4 border-t border-line pt-3 text-sm text-charcoal/70">
          {property.bedrooms !== undefined && (
            <span className="flex items-center gap-1.5">
              <BedDouble size={15} /> {property.bedrooms}
            </span>
          )}
          {property.bathrooms !== undefined && (
            <span className="flex items-center gap-1.5">
              <Bath size={15} /> {property.bathrooms}
            </span>
          )}
          {property.parking !== undefined && (
            <span className="flex items-center gap-1.5">
              <Car size={15} /> {property.parking}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Maximize size={15} /> {property.landSize}m²
          </span>
        </div>
      </div>
    </Link>
  );
}
