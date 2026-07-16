import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BedDouble,
  Bath,
  Car,
  Maximize,
  MapPin,
  Phone,
  MessageCircle,
  School,
  HeartPulse,
  Share2,
  Heart,
} from "lucide-react";
import { properties, agents, formatPrice } from "@/lib/mock-data";
import PropertyGallery from "@/components/PropertyGallery";
import MortgageCalculator from "@/components/MortgageCalculator";
import PropertyCard from "@/components/PropertyCard";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) return {};
  return {
    title: property.title,
    description: property.description,
    openGraph: {
      title: property.title,
      description: property.description,
      images: [property.image],
    },
  };
}

const nearbySchools = [
  { name: "Green Hills Academy", distance: "1.2 km" },
  { name: "Riviera High School", distance: "2.5 km" },
];

const nearbyHospitals = [
  { name: "King Faisal Hospital", distance: "3.1 km" },
  { name: "Kacyiru Police Hospital", distance: "1.8 km" },
];

export default function PropertyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) notFound();

  const agent = agents.find((a) => a.id === property.agentId);
  const gallery = [property.image, property.image, property.image, property.image, property.image];
  const similar = properties
    .filter((p) => p.id !== property.id && p.type === property.type)
    .slice(0, 3);

  const mapQuery = encodeURIComponent(
    `${property.sector}, ${property.district}, Rwanda`
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <nav className="text-xs text-charcoal/50">
        <Link href="/properties" className="hover:text-forest">
          Properties
        </Link>{" "}
        / <span className="text-charcoal/70">{property.title}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-forest-dark sm:text-3xl">
            {property.title}
          </h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-charcoal/60">
            <MapPin size={14} className="text-sage" />
            {property.village}, {property.sector}, {property.district}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-2xl text-gold">
            {formatPrice(property.price, property.currency)}
            {property.purpose === "Rent" ? " / mo" : ""}
          </p>
          <p className="text-xs text-charcoal/45">ID: {property.id.toUpperCase()}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PropertyGallery images={gallery} title={property.title} />

          <div className="mt-8 flex flex-wrap gap-6 rounded-lg border border-line bg-white p-5">
            {property.bedrooms !== undefined && (
              <div className="flex items-center gap-2 text-sm text-charcoal/70">
                <BedDouble size={18} className="text-forest" /> {property.bedrooms} Bedrooms
              </div>
            )}
            {property.bathrooms !== undefined && (
              <div className="flex items-center gap-2 text-sm text-charcoal/70">
                <Bath size={18} className="text-forest" /> {property.bathrooms} Bathrooms
              </div>
            )}
            {property.parking !== undefined && (
              <div className="flex items-center gap-2 text-sm text-charcoal/70">
                <Car size={18} className="text-forest" /> {property.parking} Parking
              </div>
            )}
            <div className="flex items-center gap-2 text-sm text-charcoal/70">
              <Maximize size={18} className="text-forest" /> {property.landSize} m²
            </div>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl text-forest-dark">Description</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
              {property.description}
            </p>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl text-forest-dark">Amenities</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {property.amenities.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-line px-3 py-1 text-xs text-charcoal/70"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl text-forest-dark">Location</h2>
            <div className="mt-3 overflow-hidden rounded-lg border border-line">
              <iframe
                title="Property location map"
                src={`https://maps.google.com/maps?q=${mapQuery}&z=14&output=embed`}
                className="h-72 w-full"
                loading="lazy"
              />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-white p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-forest-dark">
                  <School size={16} className="text-gold" /> Nearby Schools
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-charcoal/60">
                  {nearbySchools.map((s) => (
                    <li key={s.name} className="flex justify-between">
                      <span>{s.name}</span>
                      <span className="text-charcoal/40">{s.distance}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-line bg-white p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-forest-dark">
                  <HeartPulse size={16} className="text-gold" /> Nearby Hospitals
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-charcoal/60">
                  {nearbyHospitals.map((s) => (
                    <li key={s.name} className="flex justify-between">
                      <span>{s.name}</span>
                      <span className="text-charcoal/40">{s.distance}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {agent && (
            <div className="rounded-lg border border-line bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-full">
                  <Image src={agent.image} alt={agent.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-display text-base text-forest-dark">{agent.name}</p>
                  <p className="text-xs text-gold">{agent.role}</p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <a
                  href={`tel:${agent.phone}`}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-line py-2.5 text-xs font-semibold text-forest hover:border-gold"
                >
                  <Phone size={14} /> Call
                </a>
                <a
                  href={`https://wa.me/${agent.whatsapp}?text=${encodeURIComponent(
                    `Hi, I'm interested in ${property.title} (ID: ${property.id.toUpperCase()})`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-forest py-2.5 text-xs font-semibold text-ivory hover:bg-forest-light"
                >
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </div>
              <form className="mt-4 space-y-2.5 border-t border-line pt-4">
                <input
                  placeholder="Your name"
                  className="w-full rounded-md border border-line px-3 py-2 text-sm"
                />
                <input
                  placeholder="Phone or email"
                  className="w-full rounded-md border border-line px-3 py-2 text-sm"
                />
                <textarea
                  placeholder={`I'm interested in this property...`}
                  rows={3}
                  className="w-full rounded-md border border-line px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  className="w-full rounded-md bg-gold py-2.5 text-sm font-semibold text-forest-dark hover:bg-gold-light"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          )}

          <div className="flex gap-2">
            <button className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-line bg-white py-2.5 text-xs font-semibold text-forest hover:border-gold">
              <Heart size={14} /> Save
            </button>
            <button className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-line bg-white py-2.5 text-xs font-semibold text-forest hover:border-gold">
              <Share2 size={14} /> Share
            </button>
          </div>

          <MortgageCalculator
            defaultPrice={
              property.currency === "USD" ? property.price : property.price
            }
          />
        </div>
      </div>

      {similar.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl text-forest-dark">
            Similar Properties
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
