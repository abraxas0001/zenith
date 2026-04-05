import { siteContent } from "@/data/siteContent";

export function Opportunity() {
  return (
    <section className="section-card p-4 md:p-8">
      <p className="vintage-label">Market context</p>
      <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        {siteContent.opportunity.title}
      </h2>
      <p className="mt-2 text-muted-foreground">
        The core demand story is backed by connectivity, industrial expansion,
        and long-term residential/farm demand trends.
      </p>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {siteContent.opportunity.points.map((point, index) => (
          <article
            key={point}
            className="estate-card p-5 text-sm text-muted-foreground md:text-base"
          >
            <p className="vintage-label mb-2 text-xs">
              0{index + 1}
            </p>
            <p className="text-foreground">{point}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
