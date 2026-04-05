"use client";

import { useState } from "react";
import Link from "next/link";
import { MediaCover } from "@/components/ui/MediaCover";
import { siteContent } from "@/data/siteContent";

export function DeliveredProjectsSection() {
  const projects = siteContent.deliveredProjects;
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);

  return (
    <section className="space-y-12" aria-label="Completed reference deliveries">
      <div className="border-b border-white/10 pb-4">
        <p className="vintage-label">Delivery proof</p>
        <h2 className="display-font mt-2 text-2xl font-semibold text-foreground md:text-3xl">
          Completed reference sites
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground md:text-base">
          Documented handovers from earlier tranches — for diligence on how we shoot, clip, and describe delivered land.
          These are{" "}
          <span className="font-semibold text-foreground">not</span> the active group-deal listings (
          <span className="zenith-locale-name">Buchenalli</span> /{" "}
          <span className="zenith-locale-name">Hallikhed</span>
          ).
        </p>
      </div>

      {projects.map((p) => (
        <article
          key={p.id}
          id={`delivered-${p.id}`}
          className="scroll-mt-28 space-y-5 rounded-2xl border border-white/10 bg-black/20 p-5 md:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
            <div className="relative aspect-video w-full max-w-xl overflow-hidden rounded-xl border border-white/12 lg:max-w-none">
              <div className="absolute inset-x-0 bottom-0 h-[200%] w-full">
                <MediaCover
                  src={p.coverImage}
                  alt={p.title}
                  fill
                  className="object-cover object-bottom"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
            <div>
              <h3 className="display-font text-xl font-semibold text-foreground md:text-2xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{p.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/90" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="/contact" className="btn btn-outline btn-sm">
                  Ask about similar delivery
                </Link>
                <Link href="/projects#story-proof" className="btn btn-outline btn-sm border-violet-400/35 text-violet-100">
                  Back to story flow
                </Link>
              </div>
            </div>
          </div>

          {p.gallery.length > 0 ? (
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.14em] text-violet-200/85">Pics</p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[p.coverImage, ...p.gallery].filter((src, i, arr) => arr.indexOf(src) === i).map((src, i) => (
                  <div
                    key={`${p.id}-${src}-${i}`}
                    className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10"
                    onClick={() => setPreviewSrc(src)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setPreviewSrc(src);
                      }
                    }}
                  >
                    <MediaCover
                      src={src}
                      alt={`${p.title} still ${i + 1}`}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width:640px) 45vw, 22vw"
                      priority={i === 0}
                      fallbackSrc={p.coverImage}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {p.clips?.length ? (
            <div>
              <p className="text-[0.62rem] uppercase tracking-[0.14em] text-violet-200/85">Clips</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {p.clips.map((src, i) => (
                  <div
                    key={src}
                    className="relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-black/40"
                  >
                    <MediaCover
                      src={src}
                      alt={`${p.title} clip`}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width:640px) 100vw, 45vw"
                      videoControls
                      videoAutoPlay={false}
                      poster={p.clipPosters?.[i] ?? p.coverImage}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </article>
      ))}
      {previewSrc ? (
        <div
          className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/90 p-3 md:p-6"
          onClick={() => setPreviewSrc(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <img src={previewSrc} alt="Delivered project preview" className="max-h-[94vh] max-w-[96vw] rounded-lg object-contain" />
          <button
            type="button"
            className="absolute right-3 top-3 rounded-full border border-white/35 bg-black/50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white"
            onClick={() => setPreviewSrc(null)}
          >
            Close
          </button>
        </div>
      ) : null}
    </section>
  );
}
