import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export function PropertyShowcase() {
  return (
    <section id="properties" className="section-card p-8">
      <div>
        <p className="vintage-label">Group deal focus</p>
        <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Featured Group Deal Properties
        </h2>
        <p className="mt-2 text-muted">
          Compare price, potential group savings, and location advantage.
        </p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {siteContent.properties.map((property) => (
          <article
            key={property.id}
            className="estate-card p-6 transition hover:-translate-y-1"
          >
            <h3 className="display-font text-xl font-semibold text-foreground">
              {property.name}
            </h3>
            <p className="mt-3 text-sm text-muted">Quoted Price</p>
            <p className="text-lg font-bold text-foreground">{property.priceLabel}</p>
            <p className="estate-chip mt-3 rounded-full px-3 py-2">
              {property.groupDealTarget}
            </p>
            <p className="mt-3 text-sm text-muted">{property.idealFor}</p>
            {property.areaLabel ? (
              <p className="mt-2 text-sm text-muted">{property.areaLabel}</p>
            ) : null}
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {property.highlights.map((highlight) => (
                <li key={highlight}>
                  <span className="text-foreground">- {highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/property/${property.id}`}
                className="btn btn-primary"
              >
                View Details
              </Link>
              <a
                href={property.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                View Location
              </a>
              <a
                href={property.mediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Photos & Videos
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
