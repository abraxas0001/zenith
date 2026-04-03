import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteContent } from "@/data/siteContent";

type PropertyPageProps = {
  params: { slug: string };
};

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const property = siteContent.properties.find((item) => item.id === params.slug);

  if (!property) {
    return {
      title: "Property not found",
      description: "The property you requested could not be found.",
    };
  }

  return {
    title: `${property.name} land opportunity`,
    description: property.summary,
    alternates: {
      canonical: `/property/${property.id}`,
    },
  };
}

export default function PropertyDetailPage({ params }: PropertyPageProps) {
  const property = siteContent.properties.find((item) => item.id === params.slug);

  if (!property) {
    notFound();
  }

  const additionalProperty = [
    {
      "@type": "PropertyValue",
      name: "Quoted price",
      value: property.priceLabel,
    },
    {
      "@type": "PropertyValue",
      name: "Group deal target",
      value: property.groupDealTarget,
    },
    {
      "@type": "PropertyValue",
      name: "Ideal for",
      value: property.idealFor,
    },
  ];

  if (property.areaLabel) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Area",
      value: property.areaLabel,
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: property.name,
    description: property.summary,
    url: `https://zenithfarmsteads.com/property/${property.id}`,
    additionalProperty,
  };

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 md:px-6 md:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="section-card gradient-accent p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="vintage-label">Property overview</p>
            <h1 className="display-font mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {property.name}
            </h1>
            <p className="mt-3 max-w-2xl text-muted">
              {property.summary}
            </p>
          </div>
          <div className="estate-card p-4">
            <p className="vintage-label text-xs text-muted">
              Quoted price
            </p>
            <p className="mt-2 text-2xl font-semibold text-foreground">
              {property.priceLabel}
            </p>
            <p className="mt-2 text-sm font-semibold text-brand">
              {property.groupDealTarget}
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted">
          <Link href="/projects" className="accent-link">
            Back to projects
          </Link>
          <span className="text-muted">/</span>
          <Link href="/#contact" className="accent-link">
            Schedule a site visit
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="section-card p-6">
          <p className="vintage-label">Key facts</p>
          <h2 className="display-font mt-3 text-lg font-semibold text-foreground">Highlights</h2>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <p>
              <span className="font-semibold text-foreground">Ideal for:</span>{" "}
              {property.idealFor}
            </p>
            {property.areaLabel ? (
              <p>
                <span className="font-semibold text-foreground">Area:</span>{" "}
                {property.areaLabel}
              </p>
            ) : null}
            <p>
              <span className="font-semibold text-foreground">Group target:</span>{" "}
              {property.groupDealTarget}
            </p>
          </div>
        </article>
        <article className="section-card p-6">
          <p className="vintage-label">Investment notes</p>
          <h2 className="display-font mt-3 text-lg font-semibold text-foreground">
            Investment highlights
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {property.investmentNotes.map((note) => (
              <li key={note}>
                <span className="text-foreground">- {note}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="section-card p-6">
          <p className="vintage-label">Location</p>
          <h2 className="display-font mt-3 text-lg font-semibold text-foreground">
            Location highlights
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {property.highlights.map((highlight) => (
              <li key={highlight}>
                <span className="text-foreground">- {highlight}</span>
              </li>
            ))}
          </ul>
        </article>
        {property.nearbyIndustries ? (
          <article className="section-card p-6">
            <p className="vintage-label">Industry anchors</p>
            <h2 className="display-font mt-3 text-lg font-semibold text-foreground">
              Nearby industry anchors
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {property.nearbyIndustries.map((industry) => (
                <li key={industry}>
                  <span className="text-foreground">- {industry}</span>
                </li>
              ))}
            </ul>
          </article>
        ) : (
          <article className="section-card p-6">
            <p className="vintage-label">Use cases</p>
            <h2 className="display-font mt-3 text-lg font-semibold text-foreground">
              Best use cases
            </h2>
            <p className="mt-3 text-sm text-muted">
              {property.idealFor}
            </p>
          </article>
        )}
      </section>

      <section className="section-card p-6">
        <p className="vintage-label">Map and media</p>
        <h2 className="display-font mt-3 text-lg font-semibold text-foreground">Preview assets</h2>
        <p className="mt-2 text-sm text-muted">
          Use the location pin and media folder to review access roads, terrain,
          and plot context before booking a visit.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={property.locationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Open location
          </a>
          <a
            href={property.mediaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Photos and videos
          </a>
        </div>
      </section>

      <section className="section-card cta-panel p-6">
        <p className="vintage-label">Book a visit</p>
        <h2 className="display-font mt-3 text-lg font-semibold">Plan your site visit</h2>
        <p className="mt-2 text-sm text-amber-100/80">
          Share your preferred visit day and we will coordinate the next steps.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="btn btn-light"
          >
            Contact Zenith
          </Link>
          <Link
            href="/#contact"
            className="btn btn-outline-light"
          >
            Submit inquiry
          </Link>
        </div>
      </section>
    </main>
  );
}
