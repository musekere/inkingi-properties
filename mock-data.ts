import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Inkingi Properties — visit our Kigali office, call, or send us a message.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
        Get In Touch
      </p>
      <h1 className="mt-2 font-display text-3xl text-forest-dark sm:text-4xl">
        Contact Us
      </h1>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-5">
          {[
            { icon: MapPin, label: "Office", value: "KG 7 Ave, Kacyiru, Kigali, Rwanda" },
            { icon: Phone, label: "Phone", value: "+250 788 000 111" },
            { icon: Mail, label: "Email", value: "hello@inkingiproperties.rw" },
            { icon: Clock, label: "Hours", value: "Mon – Sat, 8:00 – 18:00 CAT" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3 rounded-lg border border-line bg-white p-4">
              <Icon size={18} className="mt-0.5 text-gold" />
              <div>
                <p className="text-xs font-semibold text-charcoal/50">{label}</p>
                <p className="text-sm text-forest-dark">{value}</p>
              </div>
            </div>
          ))}

          <div className="overflow-hidden rounded-lg border border-line">
            <iframe
              title="Inkingi Properties office map"
              src="https://maps.google.com/maps?q=Kacyiru,Kigali,Rwanda&z=14&output=embed"
              className="h-56 w-full"
              loading="lazy"
            />
          </div>
        </div>

        <form className="space-y-4 rounded-lg border border-line bg-white p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input placeholder="Full name" className="rounded-md border border-line px-3 py-2.5 text-sm" />
            <input placeholder="Phone number" className="rounded-md border border-line px-3 py-2.5 text-sm" />
          </div>
          <input placeholder="Email address" className="w-full rounded-md border border-line px-3 py-2.5 text-sm" />
          <select className="w-full rounded-md border border-line px-3 py-2.5 text-sm">
            <option>I want to buy a property</option>
            <option>I want to rent a property</option>
            <option>I want to sell/list a property</option>
            <option>General inquiry</option>
          </select>
          <textarea
            placeholder="Tell us what you're looking for..."
            rows={5}
            className="w-full rounded-md border border-line px-3 py-2.5 text-sm"
          />
          <button
            type="button"
            className="w-full rounded-md bg-forest py-3 text-sm font-semibold text-ivory hover:bg-forest-light sm:w-auto sm:px-8"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
