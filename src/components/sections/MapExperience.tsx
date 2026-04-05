"use client";

import { ZenithLocaleHeadline } from "@/components/brand/ZenithLocaleHeadline";
import { siteContent } from "@/data/siteContent";
import { CorridorReliefMap } from "@/components/sections/CorridorReliefMap";

export function MapExperience() {
  return (
    <section className="w-full space-y-4 md:space-y-6">
      <div>
        <p className="vintage-label text-[0.62rem] md:text-[0.68rem]">Connectivity</p>
        <ZenithLocaleHeadline
          left="Buchenalli"
          right="Hallikhed"
          as="p"
          className="mt-2 text-[clamp(1.2rem,3.8vw,2rem)] md:mt-2.5"
        />
        <h2 className="display-font mt-2 text-xl font-semibold tracking-tight text-foreground md:mt-3 md:text-3xl lg:text-4xl">
          {siteContent.mapStory.title}
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground md:text-base">{siteContent.mapStory.subtitle}</p>
      </div>

      <div className="relative w-full space-y-3">
        <CorridorReliefMap variant="full" />

        <div className="mt-3 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] md:mt-4 md:grid md:snap-none md:grid-cols-2 md:gap-3 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {siteContent.mapStory.nodes.map((node) => (
            <article
              key={node.name}
              className="min-w-[78%] shrink-0 snap-start rounded-xl border border-white/12 bg-black/35 px-3 py-2.5 md:min-w-0 md:px-3.5 md:py-3"
            >
              <p className="text-[0.58rem] uppercase tracking-[0.12em] text-amber-200/95">{node.name}</p>
              <p className="mt-0.5 text-xs leading-snug text-slate-200 md:text-sm">{node.note}</p>
            </article>
          ))}
        </div>

        <div className="mt-3 rounded-xl border border-amber-200/25 bg-amber-200/[0.07] px-3 py-2.5 md:mt-4 md:px-4 md:py-3">
          <p className="text-[0.58rem] uppercase tracking-[0.12em] text-amber-200">Travel story</p>
          <ul className="mt-1.5 flex flex-col gap-1 text-xs text-slate-100 md:text-sm">
            {siteContent.mapStory.distances.map((line) => (
              <li key={line} className="flex gap-2">
                <span className="text-amber-200/80">·</span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
