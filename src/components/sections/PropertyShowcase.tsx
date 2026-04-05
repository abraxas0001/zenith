"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ZenithLocaleHeadline } from "@/components/brand/ZenithLocaleHeadline";
import { AdaptiveMediaGrid } from "@/components/ui/AdaptiveMediaGrid";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { siteContent } from "@/data/siteContent";
import { buildPropertySiteMedia, resolveDriveFolderUrl } from "@/lib/property-site-media";

export function PropertyShowcase() {
  const [activeId, setActiveId] = useState(siteContent.properties[0].id);
  const activeProperty = useMemo(
    () => siteContent.properties.find((property) => property.id === activeId) ?? siteContent.properties[0],
    [activeId],
  );

  const activeDriveUrl = useMemo(() => resolveDriveFolderUrl(activeProperty), [activeProperty]);
  const activeSiteMedia = useMemo(() => buildPropertySiteMedia(activeProperty), [activeProperty]);

  return (
    <section id="properties" className="section-card p-4 md:p-8">
      <div>
        <p className="vintage-label">Group deal focus</p>
        <ZenithLocaleHeadline
          left="Buchenalli"
          right="Hallikhed"
          as="p"
          className="mt-2 text-[clamp(1.15rem,3.2vw,1.75rem)]"
        />
        <h2 className="display-font mt-2 text-2xl font-semibold tracking-tight text-foreground md:mt-3 md:text-3xl">
          Featured projects, fully showcased on-site
        </h2>
        <p className="mt-2 text-muted-foreground">
          Swipe project cards, inspect visuals, and review location intelligence
          without leaving this page.
        </p>
      </div>

      <div className="-mx-2 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-2 pb-2 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:px-0">
        {siteContent.properties.map((property) => (
          <button
            key={property.id}
            onClick={() => setActiveId(property.id)}
            className={`estate-card min-w-[78%] snap-start p-5 text-left transition md:min-w-0 ${
              activeId === property.id ? "ring-2 ring-amber-300/70" : ""
            }`}
          >
            <p className="vintage-label">Featured</p>
            <h3 className="display-font mt-2 text-2xl font-semibold text-foreground">
              {property.name}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{property.summary}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.12em] text-slate-300">Quoted price</p>
            <p className="text-lg font-bold text-foreground">{property.priceLabel}</p>
            <p className="estate-chip mt-3 inline-flex rounded-full px-3 py-2">
              {property.groupDealTarget}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {property.metrics.map((metric) => (
                <div key={metric.label} className="rounded-xl border border-white/10 bg-black/20 p-2">
                  <p className="text-[0.62rem] uppercase tracking-[0.1em] text-slate-300">
                    {metric.label}
                  </p>
                  <p className="text-sm font-semibold text-white">{metric.value}</p>
                </div>
              ))}
            </div>
          </button>
        ))}
      </div>

      <article className="estate-card mt-6 overflow-hidden p-4 md:p-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="min-w-0 space-y-3">
            <AdaptiveMediaGrid
              key={activeProperty.id}
              items={activeSiteMedia.items}
              altPrefix={`${activeProperty.name} media`}
              density="compact"
              imageFallbacks={activeSiteMedia.imageFallbacks}
              videoPosters={activeSiteMedia.videoPosters}
            />
          </div>

          <div className="space-y-4">
            <h3 className="display-font text-2xl text-white md:text-3xl">{activeProperty.name}</h3>
            <p className="text-sm text-slate-200">{activeProperty.idealFor}</p>
            <ul className="space-y-2 text-sm text-slate-100">
              {activeProperty.highlights.map((highlight) => (
                <li key={highlight} className="rounded-xl border border-white/10 bg-black/20 px-3 py-2">
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="overflow-hidden rounded-2xl border border-white/15">
              <iframe
                title={`${activeProperty.name} map`}
                src={activeProperty.mapEmbedUrl}
                loading="lazy"
                className="h-52 w-full md:h-60"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <BorderGlow>
                <Link href={`/property/${activeProperty.id}`} className="btn btn-primary">
                  Explore Project
                </Link>
              </BorderGlow>
              <a href={activeProperty.locationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Maps Link
              </a>
              {activeDriveUrl ? (
                <a
                  href={activeDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Drive link
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
