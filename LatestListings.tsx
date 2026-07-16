import Image from "next/image";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/mock-data";

export default function Testimonials() {
  return (
    <section className="bg-ivory-dim py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
          Client Stories
        </p>
        <h2 className="mt-2 font-display text-3xl text-forest-dark sm:text-4xl">
          What our clients say
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-lg border border-line bg-white p-6"
            >
              <Quote className="text-gold" size={24} />
              <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
                {t.quote}
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-forest-dark">
                    {t.name}
                  </p>
                  <p className="text-xs text-charcoal/50">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
