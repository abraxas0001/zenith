"use client";

import { useEffect, useRef, useState } from "react";
import { loadMediaDimensions } from "@/lib/load-media-dimensions";
import { packMediaTiles, tryPackTwoPortraitsOneLandscape } from "@/lib/pack-media-grid";
import { MediaCover } from "@/components/ui/MediaCover";
import { isHeicSrc, isVideoSrc } from "@/lib/media";

type TileLabel = { title: string; caption?: string };

type AdaptiveMediaGridProps = {
  items: string[];
  altPrefix: string;
  className?: string;
  /** Smaller tiles so more items fit in view (e.g. property galleries). */
  density?: "default" | "compact";
  /** Indices in `items` that should autoplay muted like a reel (e.g. [0] for hero). */
  reelIndices?: number[];
  videoControls?: boolean;
  /** Same order as `items`: title/caption drawn over the bottom of each tile (no extra row height). */
  tileLabels?: TileLabel[];
  /** Optional fallback image per index (used when `items` contains HEIC files). */
  imageFallbacks?: (string | undefined)[];
  /** Optional poster per index for lazy-loaded videos. */
  videoPosters?: (string | undefined)[];
};

function gapPx(width: number): number {
  return width >= 768 ? 10 : 8;
}

function gridParams(
  width: number,
  density: "default" | "compact",
): { cols: number; rowHeight: number } {
  if (density === "compact") {
    if (width >= 1024) return { cols: 12, rowHeight: 42 };
    if (width >= 768) return { cols: 10, rowHeight: 38 };
    if (width >= 480) return { cols: 6, rowHeight: 36 };
    return { cols: 4, rowHeight: 34 };
  }
  if (width >= 1024) return { cols: 6, rowHeight: 72 };
  if (width >= 768) return { cols: 6, rowHeight: 64 };
  if (width >= 480) return { cols: 4, rowHeight: 58 };
  return { cols: 4, rowHeight: 52 };
}

export function AdaptiveMediaGrid({
  items,
  altPrefix,
  className = "",
  density = "default",
  reelIndices,
  videoControls = true,
  tileLabels,
  imageFallbacks,
  videoPosters,
}: AdaptiveMediaGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [dimsList, setDimsList] = useState<{ w: number; h: number }[] | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);

  const itemsKey = `${items.join("\0")}|${(imageFallbacks ?? []).join("\0")}`;

  /* itemsKey encodes items + fallbacks (HEIC probes use fallback URLs). */
  useEffect(() => {
    if (items.length === 0) return;
    let cancelled = false;
    Promise.all(
      items.map((src, i) => {
        const fb = imageFallbacks?.[i];
        const probe = isHeicSrc(src) && fb ? fb : src;
        return loadMediaDimensions(probe);
      }),
    ).then((dims) => {
      if (!cancelled) setDimsList(dims);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `items` is serialized in `itemsKey`
  }, [itemsKey]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const read = () => setWidth(el.getBoundingClientRect().width);
    const ro = new ResizeObserver(read);
    ro.observe(el);
    const raf = requestAnimationFrame(read);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  let pack: ReturnType<typeof packMediaTiles> & {
    cols: number;
    rowHeight: number;
    gap: number;
  } | null = null;
  if (items.length > 0 && dimsList && dimsList.length === items.length && width >= 48) {
    const { cols, rowHeight } = gridParams(width, density);
    const gap = gapPx(width);
    const withIds = items.map((src, i) => ({
      id: `m-${i}`,
      src,
      dim: dimsList[i] ?? { w: 16, h: 9 },
    }));
    const strip =
      density === "default" && tileLabels && items.length === 3
        ? tryPackTwoPortraitsOneLandscape(withIds, cols, rowHeight, width)
        : null;
    const maxColSpan =
      density === "compact" ? Math.max(3, Math.ceil(cols / 3)) : cols;
    pack = {
      ...(strip ??
        packMediaTiles(withIds, cols, rowHeight, width, {
          maxColSpan: density === "compact" ? maxColSpan : undefined,
        })),
      cols,
      rowHeight,
      gap,
    };
  }

  if (items.length === 0) return null;

  const isPhonePolicyLayout = width > 0 && width < 768;
  const imageIndices = items
    .map((src, i) => ({ src, i }))
    .filter((x) => !isVideoSrc(x.src))
    .map((x) => x.i);
  const videoIndices = items
    .map((src, i) => ({ src, i }))
    .filter((x) => isVideoSrc(x.src))
    .map((x) => x.i);

  return (
    <div ref={containerRef} className={`w-full ${className}`.trim()}>
      {isPhonePolicyLayout ? (
        <div className="grid w-full grid-cols-2 gap-2 rounded-xl border border-white/12 bg-black/25 p-1.5">
          {imageIndices.map((idx, pos) => {
            const src = items[idx];
            const label = tileLabels?.[idx];
            const isOddLast = imageIndices.length % 2 === 1 && pos === imageIndices.length - 1;
            return (
              <div
                key={`img-${idx}`}
                className={`relative min-h-0 overflow-hidden rounded-lg border border-white/10 ${
                  isOddLast ? "col-span-2 aspect-video" : "col-span-1 aspect-[4/3]"
                }`}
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
                  alt={label?.title ?? `${altPrefix} ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-300 hover:scale-[1.02]"
                  fallbackSrc={imageFallbacks?.[idx]}
                  poster={videoPosters?.[idx]}
                />
                {label ? (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/92 via-black/55 to-transparent px-2.5 pb-2 pt-10">
                    <p className="text-sm font-semibold text-white drop-shadow-sm">{label.title}</p>
                    {label.caption ? (
                      <p className="mt-0.5 line-clamp-2 text-[0.7rem] leading-snug text-slate-200/95">
                        {label.caption}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
          {videoIndices.map((idx) => {
            const src = items[idx];
            return (
              <div
                key={`vid-${idx}`}
                className="relative col-span-2 min-h-0 overflow-hidden rounded-lg border border-white/10 aspect-video"
              >
                <MediaCover
                  src={src}
                  alt={`${altPrefix} clip ${idx + 1}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  fallbackSrc={imageFallbacks?.[idx]}
                  poster={videoPosters?.[idx]}
                  lazyVideo
                  videoControls={videoControls}
                  videoAutoPlay={false}
                  videoLoop={false}
                  videoMuted={false}
                  videoPlaysInline
                />
              </div>
            );
          })}
        </div>
      ) : !pack ? (
        <div
          className={`animate-pulse rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] ${
            density === "compact" ? "min-h-[min(28vw,200px)]" : "min-h-[min(52vw,280px)]"
          }`}
          aria-hidden
        />
      ) : (
        <div
          className="grid w-full rounded-xl border border-white/12 bg-black/25 p-1.5 md:p-2"
          style={{
            gridTemplateColumns: `repeat(${pack.cols}, minmax(0, 1fr))`,
            gridAutoRows: `${pack.rowHeight}px`,
            gridAutoFlow: "dense",
            gap: `${pack.gap}px`,
            minHeight: pack.rowCount * pack.rowHeight + (pack.rowCount - 1) * pack.gap,
          }}
        >
          {pack.tiles.map((tile) => {
            const idx = Number.parseInt(tile.id.replace("m-", ""), 10);
            const reel = reelIndices?.includes(idx) ?? false;
            const label = tileLabels?.[idx];
            return (
              <div
                key={tile.id}
                className="relative min-h-0 overflow-hidden rounded-lg border border-white/10 md:rounded-xl"
                style={{
                  gridColumn: `${tile.col + 1} / span ${tile.colSpan}`,
                  gridRow: `${tile.row + 1} / span ${tile.rowSpan}`,
                }}
                onClick={() => {
                  if (!isVideoSrc(tile.src)) setPreviewSrc(tile.src);
                }}
                role={isVideoSrc(tile.src) ? undefined : "button"}
                tabIndex={isVideoSrc(tile.src) ? undefined : 0}
                onKeyDown={(e) => {
                  if (!isVideoSrc(tile.src) && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setPreviewSrc(tile.src);
                  }
                }}
              >
                <MediaCover
                  src={tile.src}
                  alt={label?.title ?? `${altPrefix} ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-300 hover:scale-[1.02]"
                  fallbackSrc={imageFallbacks?.[idx]}
                  poster={videoPosters?.[idx]}
                  lazyVideo
                  videoControls={reel ? false : videoControls}
                  videoAutoPlay={reel}
                  videoLoop={reel}
                  videoMuted={reel}
                  videoPlaysInline
                />
                {label ? (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/92 via-black/55 to-transparent px-2.5 pb-2 pt-10 md:px-3 md:pb-2.5 md:pt-12">
                    <p className="text-sm font-semibold text-white drop-shadow-sm">{label.title}</p>
                    {label.caption ? (
                      <p className="mt-0.5 line-clamp-2 text-[0.7rem] leading-snug text-slate-200/95 md:text-xs">
                        {label.caption}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      )}
      {previewSrc ? (
        <div
          className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/90 p-3 md:p-6"
          onClick={() => setPreviewSrc(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <img
            src={previewSrc}
            alt={`${altPrefix} preview`}
            className="max-h-[94vh] max-w-[96vw] rounded-lg object-contain"
          />
          <button
            type="button"
            className="absolute right-3 top-3 rounded-full border border-white/35 bg-black/50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white"
            onClick={() => setPreviewSrc(null)}
          >
            Close
          </button>
        </div>
      ) : null}
    </div>
  );
}
