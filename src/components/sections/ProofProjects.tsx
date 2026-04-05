"use client";

import { useEffect, useState } from "react";
import { AdaptiveMediaGrid } from "@/components/ui/AdaptiveMediaGrid";
import { siteContent } from "@/data/siteContent";

export function ProofProjects() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % siteContent.testimonials.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const activeTestimonial = siteContent.testimonials[index];

  return (
    <section className="section-card p-4 md:p-8">
      <p className="vintage-label">Track record</p>
      <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        Visual portfolio and trust markers
      </h2>
      <p className="mt-2 text-muted-foreground">
        Social proof designed for mobile scanning: visuals, references, and client confidence indicators.
      </p>

      <AdaptiveMediaGrid
        items={siteContent.portfolioVisuals.map((v) => v.image)}
        altPrefix="Portfolio"
        tileLabels={siteContent.portfolioVisuals.map((v) => ({
          title: v.title,
          caption: v.caption,
        }))}
        videoControls={false}
        className="mt-5"
      />

      <div className="mt-5 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="estate-card p-5">
          <p className="vintage-label">Client feedback</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{activeTestimonial.name}</h3>
          <p className="mt-2 text-sm text-slate-100">{activeTestimonial.text}</p>
          <p className="mt-3 text-amber-200">{"★".repeat(activeTestimonial.rating)}</p>
        </article>

        <article className="estate-card p-5">
          <p className="vintage-label">Authority signals</p>
          <ul className="mt-3 space-y-2">
            {siteContent.authorityBadges.map((badge) => (
              <li key={badge} className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-slate-100">
                {badge}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {siteContent.proofProjects.map((project) => (
          <article key={project.title} className="estate-card p-4">
            <p className="font-semibold text-white">{project.title}</p>
            <p className="mt-1 text-sm text-slate-300">{project.description}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.12em] text-slate-400">
              Opens the completed-delivery section on Projects (reference documentation).
            </p>
            {project.clipsPage ? (
              <a href={project.clipsPage} className="btn btn-outline btn-sm mt-3">
                View delivery docs
              </a>
            ) : null}
            {project.driveUrl ? (
              <a
                href={project.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-link mt-3 inline-block text-xs uppercase tracking-[0.15em]"
              >
                Open Drive archive
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
