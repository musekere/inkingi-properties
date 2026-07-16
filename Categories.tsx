import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-forest-dark py-20">
      <div className="contour-bg absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
        <h2 className="font-display text-3xl text-ivory sm:text-4xl">
          Have a property to sell or let?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-ivory/65">
          List with Inkingi Properties and reach thousands of verified buyers
          and tenants across Rwanda — free to list, commission only on close.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/signup?role=seller"
            className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-forest-dark transition hover:bg-gold-light"
          >
            List Your Property
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-ivory/30 px-7 py-3 text-sm font-semibold text-ivory transition hover:border-gold"
          >
            Talk to an Agent
          </Link>
        </div>
      </div>
    </section>
  );
}
