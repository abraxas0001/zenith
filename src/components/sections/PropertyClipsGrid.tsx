"use client";

import { HevcAwareVideo } from "@/components/ui/HevcAwareVideo";

type PropertyClipsGridProps = {
  clips: string[];
  poster?: string;
};

export function PropertyClipsGrid({ clips, poster }: PropertyClipsGridProps) {
  if (clips.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No clips are configured for this property yet.</p>
    );
  }

  return (
    <section className="grid gap-4 sm:grid-cols-2">
      {clips.map((src, index) => (
        <article key={src} className="overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-2">
          <HevcAwareVideo
            src={src}
            poster={poster}
            title={`Clip ${index + 1}`}
          />
          <p className="mt-2 px-1 text-xs uppercase tracking-[0.12em] text-slate-300">Clip {index + 1}</p>
        </article>
      ))}
    </section>
  );
}
