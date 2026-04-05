import { siteContent } from "@/data/siteContent";

export function Brochures() {
  return (
    <section className="section-card p-4 md:p-8">
      <p className="vintage-label">Reference decks</p>
      <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        Brochures and Pitch Decks
      </h2>
      <p className="mt-2 text-muted-foreground">
        Open the original brochures used for property and NIMZ context.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        {siteContent.brochures.map((brochure) => (
          <a
            key={brochure.title}
            href={brochure.href}
            className="estate-chip rounded-full px-4 py-2"
          >
            {brochure.title}
          </a>
        ))}
      </div>
    </section>
  );
}
