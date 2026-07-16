import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { agents } from "@/lib/mock-data";

export default function AgentsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
        Our Team
      </p>
      <h2 className="mt-2 font-display text-3xl text-forest-dark sm:text-4xl">
        Meet Our Agents
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="overflow-hidden rounded-lg border border-line bg-white"
          >
            <div className="relative h-56 w-full">
              <Image
                src={agent.image}
                alt={agent.name}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="font-display text-lg text-forest-dark">
                {agent.name}
              </p>
              <p className="text-xs text-gold">{agent.role}</p>
              <p className="mt-1 text-xs text-charcoal/50">
                {agent.listings} active listings
              </p>
              <div className="mt-4 flex gap-2">
                <a
                  href={`tel:${agent.phone}`}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-line py-2 text-xs font-semibold text-forest hover:border-gold"
                >
                  <Phone size={13} /> Call
                </a>
                <a
                  href={`https://wa.me/${agent.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-forest py-2 text-xs font-semibold text-ivory hover:bg-forest-light"
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/agents"
          className="text-sm font-semibold text-forest hover:text-gold"
        >
          View all agents →
        </Link>
      </div>
    </section>
  );
}
