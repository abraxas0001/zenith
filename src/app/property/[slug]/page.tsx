import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdaptiveMediaGrid } from "@/components/ui/AdaptiveMediaGrid";
import { EmbeddedGoogleMap } from "@/components/ui/EmbeddedGoogleMap";
import { nimzContent } from "@/data/nimzContent";
import { siteContent } from "@/data/siteContent";
import { buildPropertySiteMedia, resolveDriveFolderUrl } from "@/lib/property-site-media";

type PropertyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = siteContent.properties.find((item) => item.id === slug);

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
    openGraph: property.shareImage
      ? {
          images: [{ url: property.shareImage }],
        }
      : undefined,
  };
}

export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = siteContent.properties.find((item) => item.id === slug);

  if (!property) {
    notFound();
  }

  const driveFolderUrl = resolveDriveFolderUrl(property);
  const fullSiteMedia = buildPropertySiteMedia(property);
  const isClipsOnlySiteMedia = property.id === "buchenalli";
  const siteMediaItems = isClipsOnlySiteMedia ? (property.clips ?? []) : fullSiteMedia.items;
  const imageFallbacks = isClipsOnlySiteMedia
    ? siteMediaItems.map(() => undefined)
    : fullSiteMedia.imageFallbacks;
  const videoPosters = isClipsOnlySiteMedia
    ? siteMediaItems.map(() => property.shareImage)
    : fullSiteMedia.videoPosters;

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
    <main className="page-main mx-auto w-full max-w-[min(100vw,1600px)] space-y-8 px-4 py-6 sm:px-6 md:px-8 md:py-10">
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
            <p className="mt-3 max-w-2xl text-muted-foreground">
              {property.summary}
            </p>
          </div>
          <div className="estate-card p-4">
            <p className="vintage-label text-xs">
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
        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <Link href="/projects" className="accent-link">
            Back to projects
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link href="/#contact" className="accent-link">
            Schedule a site visit
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="section-card p-6">
          <p className="vintage-label">Key facts</p>
          <h2 className="display-font mt-3 text-lg font-semibold text-foreground">Highlights</h2>
          <div className="mt-4 space-y-3 text-sm text-muted-foreground">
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
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {property.investmentNotes.map((note) => (
              <li key={note}>
                <span className="text-foreground">- {note}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {property.id === "buchenalli" ? (
        <section className="section-card p-6">
          <p className="vintage-label">NIMZ corridor</p>
          <h2 className="display-font mt-3 text-lg font-semibold text-foreground">
            Key distances (approx.)
          </h2>
          <p className="mt-2 text-xs text-muted-foreground">
            Indicative road distances for orientation; verify on map and site visit.{" "}
            <Link href="/nimz" className="accent-link">
              Full NIMZ context
            </Link>
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full min-w-[260px] text-left text-sm">
              <thead className="border-b border-white/10 bg-black/20 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Place
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    km
                  </th>
                </tr>
              </thead>
              <tbody>
                {nimzContent.buchenalliDistances.map((row) => (
                  <tr key={row.label} className="border-b border-white/5 text-muted-foreground">
                    <td className="px-3 py-2.5 text-foreground">{row.label}</td>
                    <td className="px-3 py-2.5 font-semibold text-foreground">{row.km}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section className="grid gap-4 md:grid-cols-2">
        <article className="section-card p-6">
          <p className="vintage-label">Location</p>
          <h2 className="display-font mt-3 text-lg font-semibold text-foreground">
            Location highlights
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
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
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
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
            <p className="mt-3 text-sm text-muted-foreground">
              {property.idealFor}
            </p>
          </article>
        )}
      </section>

      <section id="location-map" className="scroll-mt-24 space-y-3">
        <div>
          <p className="vintage-label">Location</p>
          <h2 className="display-font mt-2 text-xl font-semibold text-foreground md:text-2xl">
            On the map
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Pinch, zoom, and switch to satellite in the corner — same area as site visits.
          </p>
        </div>
        <EmbeddedGoogleMap title={`${property.name} on Google Maps`} src={property.mapEmbedUrl} />
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={property.locationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            Open in Google Maps
          </a>
        </div>
      </section>

      <section id="site-media" className="section-card scroll-mt-24 p-6 md:p-8">
        <p className="vintage-label">Site media</p>
        <h2 className="display-font mt-3 text-lg font-semibold text-foreground md:text-xl">
          {isClipsOnlySiteMedia ? "Clips" : "Photos & clips"}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {isClipsOnlySiteMedia
            ? "This section is clips-only for Buchenalli at your request. Use Drive for full folder media."
            : "Pics and walkthrough clips load in-page. Use Drive for the full original folder (high-res and extras)."}
        </p>
        <div className="mt-5 w-full min-w-0">
          <AdaptiveMediaGrid
            key={property.id}
            items={siteMediaItems}
            altPrefix={property.name}
            className="min-w-0"
            density="compact"
            imageFallbacks={imageFallbacks}
            videoPosters={videoPosters}
          />
        </div>
        {driveFolderUrl ? (
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Drive link
            </a>
          </div>
        ) : null}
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
