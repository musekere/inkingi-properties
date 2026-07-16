import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const socialLabels = ["Facebook", "Instagram", "LinkedIn"];

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Buy Property", href: "/buy" },
      { label: "Rent Property", href: "/rent" },
      { label: "Commercial", href: "/commercial" },
      { label: "Land for Sale", href: "/land" },
      { label: "New Developments", href: "/new-developments" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Agents", href: "/agents" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-ivory/90">
      <div className="contour-divider" />
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <span className="font-display text-xl text-ivory">
              Inkingi <span className="text-gold-light">Properties</span>
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/60">
              Rwanda&apos;s trusted platform for buying, renting, and investing in
              verified homes, land, and commercial property.
            </p>
            <div className="mt-5 flex gap-3">
              {socialLabels.map((label) => (
                <a
                  key={label}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-xs font-semibold transition hover:border-gold hover:text-gold-light"
                  aria-label={label}
                >
                  {label[0]}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm uppercase tracking-wide text-gold-light">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-ivory/65 transition hover:text-ivory"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-display text-sm uppercase tracking-wide text-gold-light">
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-ivory/65">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                KG 7 Ave, Kacyiru, Kigali, Rwanda
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-gold" />
                +250 788 000 111
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-gold" />
                hello@inkingiproperties.rw
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Inkingi Properties. All rights reserved.</p>
          <p>Built for Rwanda&apos;s property market.</p>
        </div>
      </div>
    </footer>
  );
}
