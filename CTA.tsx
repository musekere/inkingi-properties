"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { districts, sectorsByDistrict, propertyTypes } from "@/lib/mock-data";

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const [purpose, setPurpose] = useState<"Buy" | "Rent">("Buy");
  const [district, setDistrict] = useState("");
  const [showMore, setShowMore] = useState(false);

  const sectors = district ? sectorsByDistrict[district] ?? [] : [];

  return (
    <div
      className={`w-full rounded-xl border border-line bg-white shadow-lg shadow-forest/5 ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      <div className="flex gap-1 rounded-full bg-ivory-dim p-1 w-fit">
        {(["Buy", "Rent"] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPurpose(p)}
            className={`rounded-full px-5 py-1.5 text-sm font-semibold transition ${
              purpose === p
                ? "bg-forest text-ivory"
                : "text-charcoal/60 hover:text-forest"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <select className="rounded-md border border-line bg-white px-3 py-2.5 text-sm text-charcoal focus:border-gold">
          <option value="">Property Type</option>
          {propertyTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className="rounded-md border border-line bg-white px-3 py-2.5 text-sm text-charcoal focus:border-gold"
        >
          <option value="">District</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <select
          className="rounded-md border border-line bg-white px-3 py-2.5 text-sm text-charcoal focus:border-gold disabled:opacity-50"
          disabled={!district}
        >
          <option value="">Sector</option>
          {sectors.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select className="rounded-md border border-line bg-white px-3 py-2.5 text-sm text-charcoal focus:border-gold">
          <option value="">Price Range</option>
          <option>Under 500K RWF</option>
          <option>500K – 1M RWF</option>
          <option>1M – 3M RWF</option>
          <option>$50K – $150K</option>
          <option>$150K – $500K</option>
          <option>$500K+</option>
        </select>

        <button className="flex items-center justify-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-forest-dark transition hover:bg-gold-light">
          <Search size={16} /> Search
        </button>
      </div>

      <button
        onClick={() => setShowMore(!showMore)}
        className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-gold"
      >
        <SlidersHorizontal size={13} />
        {showMore ? "Hide advanced filters" : "More filters"}
      </button>

      {showMore && (
        <div className="mt-3 grid grid-cols-2 gap-3 border-t border-line pt-4 sm:grid-cols-3 lg:grid-cols-6">
          <select className="rounded-md border border-line bg-white px-3 py-2 text-sm">
            <option value="">Village</option>
          </select>
          <select className="rounded-md border border-line bg-white px-3 py-2 text-sm">
            <option value="">Bedrooms</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n}>{n}+</option>
            ))}
          </select>
          <select className="rounded-md border border-line bg-white px-3 py-2 text-sm">
            <option value="">Bathrooms</option>
            {[1, 2, 3, 4].map((n) => (
              <option key={n}>{n}+</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Min Land Size (m²)"
            className="rounded-md border border-line bg-white px-3 py-2 text-sm"
          />
          <select className="rounded-md border border-line bg-white px-3 py-2 text-sm">
            <option value="">Status</option>
            <option>Available</option>
            <option>Under Offer</option>
            <option>Sold</option>
            <option>Rented</option>
          </select>
          <input
            type="text"
            placeholder="Keyword"
            className="rounded-md border border-line bg-white px-3 py-2 text-sm"
          />
        </div>
      )}
    </div>
  );
}
