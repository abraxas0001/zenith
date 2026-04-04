"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { MediaCover } from "@/components/ui/MediaCover";
import { siteContent } from "@/data/siteContent";

type StoryBlock = {
  id: string;
  label: string;
  title: string;
  text: string;
  image: string;
  fallback?: string;
  bullets?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function ProjectStoryFlow() {
  const properties = siteContent.properties;

  const blocks = useMemo<StoryBlock[]>(() => [
    {
      id: "market",
      label: "Market pulse",
      title: "Why this corridor stays on investor radar",
      text:
        "We keep the projects page focused on decision signals: momentum drivers, access, and on-ground visuals rather than dense brochure-style walls.",
      image: properties[0]?.heroImage ?? "/media/finished-sample-1/photo-01.jpg",
      fallback: properties[0]?.shareImage,
      bullets: siteContent.opportunity.points.slice(0, 3),
      ctaLabel: "Explore Buchenalli",
      ctaHref: "/property/buchenalli",
      secondaryLabel: "Site media",
      secondaryHref: "/property/buchenalli#site-media",
    },
    {
      id: "nimz",
      label: "NIMZ context",
      title: "Investment context near NIMZ",
      text:
        "Land-use scale, pipeline hooks, and how we frame the Zaheerabad–Sangareddy corridor — without turning the projects page into a PDF.",
      image: "/deck/nimz-strategic-overview.png",
      bullets: siteContent.opportunity.points.slice(0, 3),
      ctaLabel: "Open NIMZ deck",
      ctaHref: "/nimz",
      secondaryLabel: "Buchenalli",
      secondaryHref: "/property/buchenalli",
    },
    {
      id: "buchenalli",
      label: "Project 01",
      title: "Buchenalli: highway-front positioning",
      text:
        "Highway touch and industrial adjacency make this site easy to evaluate quickly on mobile. Tap through details only when you need depth.",
      image: properties[0]?.gallery[0] ?? properties[0]?.heroImage ?? "/media/finished-sample-1/photo-02.jpg",
      fallback: properties[0]?.galleryFallbacks?.[0] ?? properties[0]?.shareImage,
      bullets: properties[0]?.highlights,
      ctaLabel: "Open property",
      ctaHref: "/property/buchenalli",
      secondaryLabel: "Site media",
      secondaryHref: "/property/buchenalli#site-media",
    },
    {
      id: "hallikhed",
      label: "Project 02",
      title: "Hallikhed: elevated lake-view parcels",
      text:
        "Hallikhed is laid out to read fast: terrain, access, and use-case fit. Scroll rhythm mirrors social feeds, not static PDFs.",
      image: properties[1]?.gallery[2] ?? properties[1]?.heroImage ?? "/media/finished-sample-1/photo-03.jpg",
      fallback: properties[1]?.galleryFallbacks?.[2] ?? properties[1]?.shareImage,
      bullets: properties[1]?.highlights,
      ctaLabel: "Open property",
      ctaHref: "/property/hallikhed",
      secondaryLabel: "Site media",
      secondaryHref: "/property/hallikhed#site-media",
    },
    {
      id: "proof",
      label: "Delivery proof",
      title: "Proof that stays visual-first",
      text:
        "Reference deliveries are documented with stills and walkthrough clips in dedicated folders — separate from the active Buchenalli and Hallikhed listings. Use them to judge execution and disclosure style.",
      image:
        siteContent.deliveredProjects[0]?.coverImage ??
        siteContent.portfolioVisuals[0]?.image ??
        "/media/finished-sample-1/photo-01.jpg",
      bullets: siteContent.authorityBadges.slice(0, 3),
      ctaLabel: "Reference set 1",
      ctaHref: "/projects#delivered-finished-1",
      secondaryLabel: "Reference set 2",
      secondaryHref: "/projects#delivered-finished-2",
    },
  ], [properties]);

  const [activeId, setActiveId] = useState(blocks[0]?.id ?? "market");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    blocks.forEach((block) => {
      const node = document.getElementById(`story-${block.id}`);
      if (!node) return;

      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry?.isIntersecting) {
            setActiveId(block.id);
          }
        },
        { threshold: 0.55 },
      );

      io.observe(node);
      observers.push(io);
    });

    return () => {
      observers.forEach((io) => io.disconnect());
    };
  }, [blocks]);

  return (
    <section className="space-y-5" aria-label="Projects story flow">
      <div className="sticky top-16 z-20 border-y border-white/10 bg-[#050a13]/90 py-2 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[min(100%,1600px)] gap-2 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none] md:px-6 [&::-webkit-scrollbar]:hidden">
          {blocks.map((block) => {
            const active = activeId === block.id;
            return (
              <a
                key={block.id}
                href={`#story-${block.id}`}
                className={`shrink-0 rounded-full border px-3 py-1 text-[0.62rem] uppercase tracking-[0.14em] transition ${
                  active
                    ? "border-amber-300/65 bg-amber-100/10 text-amber-100"
                    : "border-white/15 text-slate-300 hover:border-white/35 hover:text-slate-100"
                }`}
              >
                {block.label}
              </a>
            );
          })}
        </div>
      </div>

      {blocks.map((block, index) => {
        const reverse = index % 2 === 1;
        return (
          <motion.article
            key={block.id}
            id={`story-${block.id}`}
            className="mx-auto w-full max-w-[min(100%,1600px)] border-b border-white/10 px-4 py-10 last:border-b-0 md:px-6 md:py-14"
            initial={{ opacity: 0, x: reverse ? 28 : -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.26 }}
            transition={{ duration: 0.52, ease: "easeOut" }}
          >
            <div className="grid items-center gap-5 md:gap-8 lg:grid-cols-2">
              <div className={reverse ? "lg:order-2" : ""}>
                <p className="vintage-label text-[0.62rem]">{block.label}</p>
                <h3 className="display-font mt-2 text-2xl font-semibold leading-tight text-white md:text-4xl">
                  {block.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">{block.text}</p>

                {block.bullets?.length ? (
                  <ul className="mt-4 space-y-2 text-sm text-slate-200">
                    {block.bullets.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-300/80" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {block.ctaHref ? (
                    <Link href={block.ctaHref} className="btn btn-primary btn-sm">
                      {block.ctaLabel ?? "Open"}
                    </Link>
                  ) : null}
                  {block.secondaryHref ? (
                    <Link href={block.secondaryHref} className="btn btn-outline btn-sm">
                      {block.secondaryLabel ?? "View clips"}
                    </Link>
                  ) : null}
                </div>
              </div>

              <div className={reverse ? "lg:order-1" : ""}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-white/15 md:aspect-[16/10]">
                  <MediaCover
                    src={block.image}
                    fallbackSrc={block.fallback}
                    alt={block.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
