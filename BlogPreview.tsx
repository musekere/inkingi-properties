import { ShieldCheck, MapPinned, Users, Banknote } from "lucide-react";

const points = [
  {
    icon: ShieldCheck,
    title: "Verified titles, every time",
    body: "Every listing is checked against district land records before it goes live, so you never negotiate on a property you can't legally buy.",
  },
  {
    icon: MapPinned,
    title: "Local knowledge, all 30 districts",
    body: "Our agents work the neighbourhoods they list — from Kigali's CBD to plots along Lake Kivu.",
  },
  {
    icon: Users,
    title: "A dedicated agent, not a call centre",
    body: "One point of contact from your first viewing through to signing, in English, Kinyarwanda, or French.",
  },
  {
    icon: Banknote,
    title: "Clear pricing in RWF or USD",
    body: "Every listing shows the real asking price, with no hidden agent fees added at the last minute.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
        Why Inkingi
      </p>
      <h2 className="mt-2 max-w-xl font-display text-3xl text-forest-dark sm:text-4xl">
        Property in Rwanda, without the guesswork
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {points.map(({ icon: Icon, title, body }) => (
          <div key={title}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
              <Icon size={22} />
            </span>
            <h3 className="mt-4 font-display text-lg text-forest-dark">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/60">
              {body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
