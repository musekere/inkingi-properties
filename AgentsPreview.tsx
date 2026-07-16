import Image from "next/image";
import Link from "next/link";

const locations = [
  {
    name: "Kigali City",
    listings: 540,
    image: "https://images.unsplash.com/photo-1590689858602-fbf75c6e0e33?w=800&q=80",
  },
  {
    name: "Musanze",
    listings: 88,
    image: "https://images.unsplash.com/photo-1591474200742-8e512e6f98f8?w=800&q=80",
  },
  {
    name: "Rubavu (Lake Kivu)",
    listings: 132,
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80",
  },
  {
    name: "Huye",
    listings: 54,
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800&q=80",
  },
];

export default function FeaturedLocations() {
  return (
    <section className="bg-forest py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-light">
          Where to Look
        </p>
        <h2 className="mt-2 font-display text-3xl text-ivory sm:text-4xl">
          Featured Locations
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((loc) => (
            <Link
              key={loc.name}
              href={`/properties?district=${encodeURIComponent(loc.name)}`}
              className="group relative h-64 overflow-hidden rounded-lg"
            >
              <Image
                src={loc.image}
                alt={loc.name}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <p className="font-display text-xl text-ivory">{loc.name}</p>
                <p className="text-xs text-gold-light">{loc.listings} listings</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
