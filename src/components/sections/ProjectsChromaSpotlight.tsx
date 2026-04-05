"use client";

import { ChromaGrid } from "@/components/ui/ChromaGrid";
import { siteContent } from "@/data/siteContent";

export function ProjectsChromaSpotlight() {
  const items = siteContent.properties.map((p) => ({
    image: p.shareImage ?? p.heroImage,
    title: p.name,
    subtitle: p.priceLabel,
    handle: p.areaLabel,
    url: `/property/${p.id}`,
  }));

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#071225]/70" aria-label="Explore project sites">
      <div className="px-5 pb-1 pt-5 md:px-8 md:pt-6">
        <p className="vintage-label text-[0.62rem]">Interactive</p>
        <h2 className="display-font text-lg font-semibold text-foreground md:text-xl">
          Project sites in focus
        </h2>
        <p className="text-xs text-muted-foreground md:text-sm">
          Hover for emphasis, click to open details.
        </p>
      </div>
      <div className="min-h-0 w-full pb-4 pt-1 md:pb-5">
        <ChromaGrid
          className="chroma-grid--spotlight-plain"
          items={items}
          columns={siteContent.properties.length}
          rows={1}
          damping={0.32}
          fadeOut={0.45}
          ease="power3.out"
        />
      </div>
    </section>
  );
}
