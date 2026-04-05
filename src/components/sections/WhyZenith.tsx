import { siteContent } from "@/data/siteContent";

export function WhyZenith() {
  const bullets = siteContent.about.whyZenithBullets;

  return (
    <section className="section-card p-4 md:p-8">
      <p className="vintage-label">Why Zenith</p>
      <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        Authority, amenities, and investment clarity
      </h2>
      <p className="mt-2 text-muted-foreground">
        High-conviction buyers need fast visuals: what exists, what differentiates
        the land, and why execution quality matters.
      </p>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <article className="estate-card p-4">
          <p className="vintage-label">PDF highlights</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <p className="text-slate-300">NIMZ influence</p>
              <p className="mt-1 text-xl font-semibold text-white">12,635 acres</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <p className="text-slate-300">Projected jobs</p>
              <p className="mt-1 text-xl font-semibold text-white">2,00,000</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <p className="text-slate-300">Residential demand</p>
              <p className="mt-1 text-xl font-semibold text-white">7,000 acres</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <p className="text-slate-300">Expected cycle</p>
              <p className="mt-1 text-xl font-semibold text-white">2X / 3 years*</p>
            </div>
          </div>
        </article>

        <article className="estate-card p-4">
          <p className="vintage-label">Amenities grid</p>
          <ul className="mt-3 grid gap-2">
            {[
              ["Highway Access", "Fast in-out mobility"],
              ["Industrial Pull", "MRF, Mahindra, pharma belt"],
              ["Farmhouse Potential", "Landscape-ready parcels"],
              ["Future Upside", "NIMZ-driven demand context"],
            ].map(([title, description]) => (
              <li key={title} className="rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="text-xs text-slate-300">{description}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {bullets.map((point) => (
          <li key={point} className="estate-card p-4 text-sm text-muted-foreground">
            <span className="text-foreground">{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
