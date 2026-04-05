"use client";

import Link from "next/link";
import { ZenithLocaleHeadline } from "@/components/brand/ZenithLocaleHeadline";
import { MediaCover } from "@/components/ui/MediaCover";
import { siteContent } from "@/data/siteContent";

export function PropertyStories() {
  return (
    <section className="space-y-3 md:space-y-4" aria-label="Featured properties">
      <div className="flex items-end justify-between gap-2 px-0.5">
        <div>
          <p className="vintage-label text-[0.62rem] md:text-[0.68rem]">Live deals</p>
          <ZenithLocaleHeadline
            left="Buchenalli"
            right="Hallikhed"
            className="text-lg md:text-2xl"
          />
        </div>
        <Link href="/projects" className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-amber-200/90 hover:text-amber-100">
          All details
        </Link>
      </div>

      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:snap-none md:grid-cols-2 md:overflow-visible [&::-webkit-scrollbar]:hidden">
        {siteContent.properties.map((property) => (
          <article
            key={property.id}
            className="relative w-[min(88vw,320px)] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/15 bg-black/30 shadow-lg md:w-auto md:min-w-0"
          >
            <Link href={`/property/${property.id}`} className="group block">
              <div className="relative aspect-video w-full overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 h-[200%] w-full">
                  <MediaCover
                    src={property.heroImage}
                    alt={property.name}
                    fill
                    className="object-cover object-bottom transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 88vw, 50vw"
                    fallbackSrc={property.shareImage}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3.5 md:p-4">
                  <p className="text-[0.62rem] uppercase tracking-[0.16em] text-amber-200/95">
                    {property.priceLabel}
                  </p>
                  <h3 className="display-font mt-1 text-xl font-bold text-white md:text-2xl">
                    {property.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-snug text-slate-200/95 md:text-sm">
                    {property.summary}
                  </p>
                  <span className="mt-2 inline-flex items-center text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white">
                    Open
                    <span aria-hidden className="ml-1 transition group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
