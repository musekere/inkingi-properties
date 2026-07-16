import SearchBar from "@/components/SearchBar";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-dark">
      <div className="contour-bg absolute inset-0 opacity-60" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest-dark/40 via-forest-dark/70 to-forest-dark"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-20 lg:px-8 lg:pb-36 lg:pt-28">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-light">
          Umurage w&apos;Ubutaka — A Legacy of Land
        </p>
        <h1 className="mt-5 max-w-2xl font-display text-4xl leading-[1.1] text-ivory sm:text-5xl lg:text-6xl">
          Find your place among Rwanda&apos;s thousand hills
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
          Verified homes, land, and commercial property across Kigali and
          beyond — bought, sold, and rented with clear titles and no
          surprises.
        </p>

        <div className="mt-8 flex flex-wrap gap-8 text-ivory/80">
          <div>
            <p className="font-display text-2xl text-gold-light">1,200+</p>
            <p className="text-xs text-ivory/50">Verified listings</p>
          </div>
          <div>
            <p className="font-display text-2xl text-gold-light">30</p>
            <p className="text-xs text-ivory/50">Districts covered</p>
          </div>
          <div>
            <p className="font-display text-2xl text-gold-light">4,800+</p>
            <p className="text-xs text-ivory/50">Happy clients</p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <div className="-mb-16 lg:-mb-20">
          <SearchBar />
        </div>
      </div>
      <div className="h-16 lg:h-20" />
    </section>
  );
}
