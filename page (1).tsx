"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

export default function MortgageCalculator({
  defaultPrice,
}: {
  defaultPrice: number;
}) {
  const [price, setPrice] = useState(defaultPrice);
  const [downPct, setDownPct] = useState(20);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(16); // typical Rwandan mortgage rate range

  const monthly = useMemo(() => {
    const principal = price * (1 - downPct / 100);
    const monthlyRate = rate / 100 / 12;
    const n = years * 12;
    if (monthlyRate === 0) return principal / n;
    return (
      (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) /
      (Math.pow(1 + monthlyRate, n) - 1)
    );
  }, [price, downPct, years, rate]);

  return (
    <div className="rounded-lg border border-line bg-white p-6">
      <h3 className="flex items-center gap-2 font-display text-lg text-forest-dark">
        <Calculator size={18} className="text-gold" /> Mortgage Calculator
      </h3>
      <div className="mt-4 space-y-4">
        <div>
          <label className="text-xs font-semibold text-charcoal/60">
            Property Price
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="mt-1 w-full rounded-md border border-line px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-charcoal/60">
            Down Payment: {downPct}%
          </label>
          <input
            type="range"
            min={0}
            max={80}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className="mt-1 w-full accent-forest"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-charcoal/60">
              Term (years)
            </label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="mt-1 w-full rounded-md border border-line px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-charcoal/60">
              Interest Rate (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-1 w-full rounded-md border border-line px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-md bg-forest/5 p-4 text-center">
        <p className="text-xs text-charcoal/60">Estimated Monthly Payment</p>
        <p className="mt-1 font-display text-2xl text-forest">
          {monthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        </p>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-charcoal/45">
        Estimate only, for guidance. Actual rates and terms depend on your
        bank or SACCO&apos;s assessment.
      </p>
    </div>
  );
}
