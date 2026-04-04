"use client";

import Link from "next/link";
import { DeckImage } from "@/components/ui/DeckImage";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { nimzContent, nimzFigures } from "@/data/nimzContent";
import { siteContent } from "@/data/siteContent";

const toc = [
  { id: "nimz-hero", label: "Overview" },
  { id: "nimz-intro", label: "NIMZ" },
  { id: "nimz-facts", label: "Scale" },
  { id: "nimz-connectivity", label: "Access" },
  { id: "nimz-market", label: "Demand" },
  { id: "nimz-sectors", label: "Sectors" },
  { id: "nimz-land-use", label: "Land use" },
  { id: "nimz-advantage", label: "Edge" },
  { id: "nimz-plans", label: "Plans" },
  { id: "nimz-offer", label: "Offer" },
  { id: "nimz-pipeline", label: "Pipeline" },
  { id: "nimz-industrial", label: "Projects" },
  { id: "nimz-vision", label: "Why us" },
  { id: "nimz-contact", label: "Contact" },
] as const;

function Figure({
  src,
  alt,
  caption,
  priority,
  wide,
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
  wide?: boolean;
}) {
  return (
    <figure>
      <div className={`relative overflow-hidden bg-black/20 ${wide ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
        <DeckImage
          src={src}
          alt={alt}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1400px) 90vw, 1300px"
          priority={priority}
        />
      </div>
      <figcaption className="mt-2 flex items-center justify-between gap-3 px-1 text-[0.68rem] text-slate-500">
        <span>{caption}</span>
        <a href={src} target="_blank" rel="noopener noreferrer" className="shrink-0 text-amber-200/70 hover:text-amber-100">
          Full size
        </a>
      </figcaption>
    </figure>
  );
}

function Band({
  id,
  children,
  from,
}: {
  id: string;
  children: React.ReactNode;
  from?: "left" | "right";
}) {
  const x = from === "right" ? 40 : from === "left" ? -40 : 0;
  return (
    <motion.section
      id={id}
      className="scroll-mt-28"
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-relaxed text-slate-200 md:text-[0.94rem]">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function NimzDeckPage() {
  const n = nimzContent;
  const [activeId, setActiveId] = useState<string>(toc[0].id);

  const ids = useMemo(() => toc.map((t) => t.id), []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ids.forEach((sectionId) => {
      const node = document.getElementById(sectionId);
      if (!node) return;
      const io = new IntersectionObserver(
        ([entry]) => { if (entry?.isIntersecting) setActiveId(sectionId); },
        { threshold: 0.2, rootMargin: "-15% 0px -50% 0px" },
      );
      io.observe(node);
      observers.push(io);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return (
    <>
      {/* ── Sticky nav ── */}
      <div className="sticky top-16 z-20 border-b border-white/10 bg-[#050a13]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[min(100vw,1600px)] items-center gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:px-8">
          {toc.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`shrink-0 rounded-full px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                  active
                    ? "bg-amber-400/15 text-amber-200 shadow-[0_0_12px_rgba(213,176,115,0.15)]"
                    : "text-slate-500 hover:text-slate-200"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>

      {/* ── Hero / Summary ── */}
      <Band id="nimz-hero">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#050912] via-transparent to-[#050912]" />
          <div className="absolute inset-0 opacity-[0.14]">
            <DeckImage src={nimzFigures.regionalContext} alt="" fill className="object-cover" priority />
          </div>
          <div className="relative mx-auto max-w-[min(100vw,1600px)] px-5 py-16 md:px-10 md:py-24 lg:py-32">
            <p className="vintage-label text-[0.62rem]">Investment opportunity</p>
            <h1 className="display-font mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              {n.pageTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-300 md:text-lg">{n.hero.subtitle}</p>
            <ul className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
              {n.hero.executiveSummary.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-slate-200">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">Contact Zenith</Link>
              <Link href="/property/buchenalli" className="btn btn-outline">Buchenalli listing</Link>
            </div>
          </div>
        </div>
      </Band>

      {/* ── Intro ── */}
      <Band id="nimz-intro" from="right">
        <div className="mx-auto grid max-w-[min(100vw,1600px)] items-center gap-8 px-5 py-14 md:px-10 lg:grid-cols-2 lg:py-20">
          <div className="order-2 lg:order-1">
            <Figure
              src={nimzFigures.infographicThreeColumn}
              alt={n.figureCaptions.infographicThreeColumn}
              caption={n.figureCaptions.infographicThreeColumn}
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="vintage-label text-[0.62rem]">Introduction</p>
            <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.nimzIntro.title}</h2>
            {n.nimzIntro.paragraphs.map((p) => (
              <p key={p} className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base">{p}</p>
            ))}
            <p className="mt-5 border-l-2 border-amber-400/40 pl-4 text-sm text-slate-200">{n.nimzIntro.projectFocus}</p>
          </div>
        </div>
      </Band>

      {/* ── Facts / Scale ── */}
      <Band id="nimz-facts" from="left">
        <div className="bg-gradient-to-b from-transparent via-slate-900/30 to-transparent">
          <div className="mx-auto grid max-w-[min(100vw,1600px)] items-start gap-8 px-5 py-14 md:px-10 lg:grid-cols-2 lg:py-20">
            <div>
              <p className="vintage-label text-[0.62rem]">Location & scale</p>
              <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.facts.title}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/8 bg-black/25 p-5">
                  <p className="text-xs uppercase tracking-wider text-slate-500">Mandals</p>
                  <p className="mt-2 text-sm text-slate-200">{n.facts.mandals}</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/25 p-5">
                  <p className="text-xs uppercase tracking-wider text-slate-500">Scale</p>
                  <p className="mt-2 text-2xl font-bold text-white">{n.facts.totalAcres}</p>
                  <p className="text-xs text-slate-400">{n.facts.totalAcresLabel}</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-black/25 p-5 sm:col-span-2">
                  <p className="text-xs uppercase tracking-wider text-slate-500">Objective</p>
                  <p className="mt-2 text-sm text-slate-200">{n.facts.objective}</p>
                </div>
              </div>
              <p className="mt-4 text-xs text-slate-500">{n.facts.tgiicLine}</p>
            </div>
            <Figure
              src={nimzFigures.rrrLanduseTable}
              alt={n.figureCaptions.rrrLanduseTable}
              caption={n.figureCaptions.rrrLanduseTable}
            />
          </div>
        </div>
      </Band>

      {/* ── Connectivity ── */}
      <Band id="nimz-connectivity" from="right">
        <div className="mx-auto grid max-w-[min(100vw,1600px)] items-center gap-8 px-5 py-14 md:px-10 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="vintage-label text-[0.62rem]">Connectivity</p>
            <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.connectivity.title}</h2>
            <div className="mt-6">
              <Bullets items={n.connectivity.bullets} />
            </div>
          </div>
          <Figure
            src={nimzFigures.strategicOverview}
            alt={n.figureCaptions.strategicOverview}
            caption={n.figureCaptions.strategicOverview}
          />
        </div>
      </Band>

      {/* ── Market opportunity ── */}
      <Band id="nimz-market" from="left">
        <div className="bg-gradient-to-b from-transparent via-slate-900/30 to-transparent">
          <div className="mx-auto grid max-w-[min(100vw,1600px)] items-start gap-8 px-5 py-14 md:px-10 lg:grid-cols-2 lg:py-20">
            <Figure
              src={nimzFigures.regionalContext}
              alt={n.figureCaptions.regionalContext}
              caption={n.figureCaptions.regionalContext}
            />
            <div>
              <p className="vintage-label text-[0.62rem]">Demand</p>
              <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.marketOpportunity.title}</h2>
              <div className="mt-6">
                <Bullets items={n.marketOpportunity.bullets} />
              </div>
            </div>
          </div>
        </div>
      </Band>

      {/* ── Focus sectors ── */}
      <Band id="nimz-sectors" from="right">
        <div className="mx-auto max-w-[min(100vw,1600px)] px-5 py-14 md:px-10 lg:py-20">
          <p className="vintage-label text-[0.62rem]">Sectors</p>
          <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.focusSectors.title}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {n.focusSectors.items.map((item) => (
              <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm text-slate-200 transition hover:border-amber-400/25 hover:bg-amber-400/[0.04]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </Band>

      {/* ── Land-use table + infographic ── */}
      <Band id="nimz-land-use" from="left">
        <div className="bg-gradient-to-b from-transparent via-slate-900/30 to-transparent">
          <div className="mx-auto grid max-w-[min(100vw,1600px)] items-start gap-8 px-5 py-14 md:px-10 lg:grid-cols-[1fr_1.1fr] lg:py-20">
            <div>
              <p className="vintage-label text-[0.62rem]">Land use</p>
              <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.landUse.title}</h2>
              <p className="mt-2 text-xs text-slate-500">{n.landUse.caption}</p>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-white/8">
                <table className="w-full min-w-[320px] text-left text-sm">
                  <thead className="border-b border-white/8 bg-black/30 text-[0.68rem] uppercase tracking-wide text-slate-500">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 font-medium">Category</th>
                      <th scope="col" className="px-4 py-2.5 font-medium text-right">Acres</th>
                      <th scope="col" className="px-4 py-2.5 font-medium text-right">%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {n.landUse.rows.map((row) => (
                      <tr key={row.category} className="border-b border-white/[0.04] text-slate-200">
                        <td className="px-4 py-2.5">{row.category}</td>
                        <td className="px-4 py-2.5 text-right font-semibold text-white">{row.acres}</td>
                        <td className="px-4 py-2.5 text-right text-slate-400">{row.pct}%</td>
                      </tr>
                    ))}
                    <tr className="bg-amber-500/8 text-amber-100">
                      <td className="px-4 py-2.5 font-semibold">Total</td>
                      <td className="px-4 py-2.5 text-right font-semibold">{n.landUse.totalAcres}</td>
                      <td className="px-4 py-2.5 text-right font-semibold">100%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <Figure
              src={nimzFigures.infographicThreeColumn}
              alt={n.figureCaptions.infographicThreeColumn}
              caption="Decoding NIMZ: companies, connectivity, development zones."
            />
          </div>
        </div>
      </Band>

      {/* ── Competitive advantage ── */}
      <Band id="nimz-advantage" from="right">
        <div className="mx-auto max-w-[min(100vw,1600px)] px-5 py-14 md:px-10 lg:py-20">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <div>
              <p className="vintage-label text-[0.62rem]">Advantage</p>
              <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.competitiveAdvantage.title}</h2>
              <div className="mt-6">
                <Bullets items={n.competitiveAdvantage.bullets} />
              </div>
            </div>
            <Figure
              src={nimzFigures.siteEnvironmental}
              alt={n.figureCaptions.siteEnvironmental}
              caption={n.figureCaptions.siteEnvironmental}
            />
          </div>
        </div>
      </Band>

      {/* ── Master plans (full-bleed) ── */}
      <Band id="nimz-plans">
        <div className="bg-gradient-to-b from-transparent via-slate-900/30 to-transparent">
          <div className="mx-auto max-w-[min(100vw,1600px)] px-5 py-14 md:px-10 lg:py-20">
            <p className="vintage-label text-[0.62rem]">Master plans</p>
            <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">Conceptual master plans</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">L&T Infra Engineering conceptual layouts. These are planning-phase graphics; final notifications govern.</p>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <Figure src={nimzFigures.masterPlanLt} alt={n.figureCaptions.masterPlanLt} caption={n.figureCaptions.masterPlanLt} />
              <Figure src={nimzFigures.masterPlanWide} alt={n.figureCaptions.masterPlanWide} caption={n.figureCaptions.masterPlanWide} />
            </div>
          </div>
        </div>
      </Band>

      {/* ── Site layout (full-bleed) ── */}
      <Band id="nimz-offer" from="left">
        <div className="mx-auto max-w-[min(100vw,1600px)] px-5 py-14 md:px-10 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <Figure
              src={nimzFigures.siteLayoutProcurement}
              alt={n.figureCaptions.siteLayoutProcurement}
              caption={n.figureCaptions.siteLayoutProcurement}
            />
            <div>
              <p className="vintage-label text-[0.62rem]">Offer</p>
              <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.standardOffer.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">{n.standardOffer.text}</p>
              <div className="mt-8 rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-5">
                <h3 className="text-sm font-semibold text-amber-200">{n.financialHighlight.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{n.financialHighlight.text}</p>
                <p className="mt-3 text-xs text-amber-100/70">{n.financialHighlight.disclaimerRef}</p>
              </div>
              <p className="mt-3 text-[0.68rem] text-slate-600">{siteContent.disclaimer}</p>
            </div>
          </div>
        </div>
      </Band>

      {/* ── Pipeline sites ── */}
      <Band id="nimz-pipeline" from="right">
        <div className="bg-gradient-to-b from-transparent via-slate-900/30 to-transparent">
          <div className="mx-auto max-w-[min(100vw,1600px)] px-5 py-14 md:px-10 lg:py-20">
            <p className="vintage-label text-[0.62rem]">Pipeline</p>
            <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">Sites in conversation</h2>
            <p className="mt-2 text-sm text-slate-400">Availability changes weekly. Confirm on a call or visit.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {n.pipelineSites.map((site) => (
                <div
                  key={site.id}
                  className="group flex flex-col rounded-2xl border border-white/8 bg-white/[0.02] p-5 transition hover:border-amber-400/25 hover:bg-amber-400/[0.03]"
                >
                  <h3 className="text-base font-semibold text-white">{site.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-300">{site.hook}</p>
                  <p className="mt-2 text-xs text-slate-500">{site.area}</p>
                  <p className="mt-2 text-sm font-medium text-amber-200/90">{site.offerLine}</p>
                  <div className="mt-4">
                    {"propertyHref" in site && site.propertyHref ? (
                      <Link href={site.propertyHref} className="btn btn-primary btn-sm">Open property</Link>
                    ) : (
                      <Link href="/contact" className="btn btn-outline btn-sm">Request details</Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Band>

      {/* ── Industrial momentum ── */}
      <Band id="nimz-industrial" from="left">
        <div className="mx-auto grid max-w-[min(100vw,1600px)] items-start gap-8 px-5 py-14 md:px-10 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="vintage-label text-[0.62rem]">Industrial momentum</p>
            <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.upcomingIndustrial.title}</h2>
            <p className="mt-2 text-xs text-slate-500">{n.upcomingIndustrial.caption}</p>
            <div className="mt-6">
              <Bullets items={n.upcomingIndustrial.items} />
            </div>
          </div>
          <Figure
            src={nimzFigures.strategicOverview}
            alt={n.figureCaptions.strategicOverview}
            caption="Strategic context: highway, industrial names, and proximity."
          />
        </div>
      </Band>

      {/* ── Vision / Why Zenith ── */}
      <Band id="nimz-vision" from="right">
        <div className="bg-gradient-to-b from-transparent via-slate-900/30 to-transparent">
          <div className="mx-auto max-w-[min(100vw,1600px)] px-5 py-14 md:px-10 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <p className="vintage-label text-[0.62rem]">Vision & mission</p>
                <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{n.whyZenithDeck.title}</h2>
                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-300/80">Vision</p>
                    <p className="mt-2 text-sm text-slate-200">{n.visionMission.vision}</p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-300/80">Mission</p>
                    <p className="mt-2 text-sm text-slate-200">{n.visionMission.mission}</p>
                  </div>
                </div>
              </div>
              <div>
                <p className="vintage-label text-[0.62rem]">Credentials</p>
                <div className="mt-6">
                  <Bullets items={n.whyZenithDeck.bullets} />
                </div>
                <Link href="/about" className="btn btn-outline btn-sm mt-8">About Zenith</Link>
              </div>
            </div>
          </div>
        </div>
      </Band>

      {/* ── Contact / QR ── */}
      <Band id="nimz-contact" from="left">
        <div className="mx-auto max-w-[min(100vw,1600px)] px-5 py-14 md:px-10 lg:py-20">
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <p className="vintage-label text-[0.62rem]">Contact</p>
              <h2 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">Scan or tap</h2>
              <p className="mt-3 text-sm text-slate-300">{n.contactFooter.note}</p>
              <p className="mt-3 text-sm text-slate-300">
                <span className="text-slate-500">Phone: </span>
                <a href={`tel:${siteContent.contact.phone.replace(/\s/g, "")}`} className="accent-link">{siteContent.contact.phone}</a>
              </p>
              <p className="mt-1 text-sm text-slate-300">
                <span className="text-slate-500">Address: </span>
                502, Sumi Residency, Kokapet, Hyderabad-500075
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://wa.me/917995248886" target="_blank" rel="noopener noreferrer" className="btn btn-primary">WhatsApp</a>
                <Link href="/contact" className="btn btn-outline">Contact page</Link>
              </div>
            </div>
            <figure className="mx-auto w-[200px] text-center md:w-[220px]">
              <div className="overflow-hidden rounded-2xl bg-white p-3">
                <DeckImage
                  src={nimzFigures.qr}
                  alt={n.figureCaptions.qr}
                  width={400}
                  height={400}
                  className="h-full w-full object-contain"
                  priority={false}
                />
              </div>
              <figcaption className="mt-2 text-xs text-slate-500">
                <a href="https://wa.me/917995248886" target="_blank" rel="noopener noreferrer" className="text-amber-200/70 hover:text-amber-100">
                  Scan or click to WhatsApp
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </Band>
    </>
  );
}
