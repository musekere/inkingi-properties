"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Globe, Coins, Search, Heart } from "lucide-react";

const nav = [
  { label: "Buy", href: "/buy" },
  { label: "Rent", href: "/rent" },
  { label: "Commercial", href: "/commercial" },
  { label: "Land", href: "/land" },
  { label: "New Developments", href: "/new-developments" },
  { label: "Agents", href: "/agents" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [currency, setCurrency] = useState<"RWF" | "USD">("RWF");
  const [lang, setLang] = useState<"EN" | "FR" | "RW">("EN");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-forest font-display text-lg text-gold-light">
            I
          </span>
          <span className="font-display text-xl tracking-tight text-forest">
            Inkingi <span className="text-gold">Properties</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-charcoal/80 transition hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={() => setCurrency(currency === "RWF" ? "USD" : "RWF")}
            className="flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-forest transition hover:border-gold"
            aria-label="Switch currency"
          >
            <Coins size={14} /> {currency}
          </button>
          <button
            onClick={() => {
              const order: Array<"EN" | "FR" | "RW"> = ["EN", "FR", "RW"];
              setLang(order[(order.indexOf(lang) + 1) % order.length]);
            }}
            className="flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-forest transition hover:border-gold"
            aria-label="Switch language"
          >
            <Globe size={14} /> {lang}
          </button>
          <Link
            href="/favorites"
            className="flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-forest transition hover:border-gold"
          >
            <Heart size={14} /> Saved
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-forest px-4 py-2 text-xs font-semibold text-ivory transition hover:bg-forest-light"
          >
            Log In
          </Link>
        </div>

        <button
          className="flex items-center gap-2 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-ivory px-5 pb-6 lg:hidden">
          <div className="flex flex-col gap-1 pt-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-sm font-medium text-charcoal/80 hover:bg-ivory-dim"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-2">
              <Link
                href="/login"
                className="flex-1 rounded-full bg-forest px-4 py-2.5 text-center text-sm font-semibold text-ivory"
              >
                Log In
              </Link>
              <Link
                href="/properties"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-forest px-4 py-2.5 text-center text-sm font-semibold text-forest"
              >
                <Search size={14} /> Search
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
