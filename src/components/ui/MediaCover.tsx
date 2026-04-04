"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { isHeicSrc, isVideoSrc } from "@/lib/media";

type MediaCoverProps = {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Browser-safe fallback for HEIC/HEIF files. */
  fallbackSrc?: string;
  /** Still shown until the video is allowed to load (saves bandwidth). */
  poster?: string;
  /** When true, defer mounting &lt;video src&gt; until near viewport. Default: true for video unless priority. */
  lazyVideo?: boolean;
  videoMuted?: boolean;
  videoLoop?: boolean;
  videoAutoPlay?: boolean;
  videoPlaysInline?: boolean;
  videoControls?: boolean;
};

function LazyVideoCover({
  src,
  alt,
  fill,
  className,
  sizes,
  priority,
  poster,
  lazyVideo,
  videoMuted,
  videoLoop,
  videoAutoPlay,
  videoPlaysInline,
  videoControls,
}: Omit<MediaCoverProps, "src" | "fallbackSrc"> & { src: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(() => !lazyVideo || !!priority);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (shouldLoad || !wrapRef.current) return;
    const el = wrapRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "120px", threshold: 0.06 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shouldLoad, lazyVideo, priority]);

  useEffect(() => {
    if (!shouldLoad || !videoRef.current || !videoAutoPlay || videoControls) return;
    const v = videoRef.current;
    const p = v.play();
    if (p) void p.catch(() => {});
  }, [shouldLoad, videoAutoPlay, videoControls]);

  const videoClass =
    fill
      ? `absolute inset-0 h-full w-full object-cover ${className}`.trim()
      : className;

  if (!shouldLoad) {
    return (
      <div
        ref={wrapRef}
        className={fill ? "absolute inset-0 overflow-hidden" : "relative block min-h-[100px] overflow-hidden"}
      >
        {poster ? (
          <Image
            src={poster}
            alt={alt}
            fill
            sizes={sizes}
            className={`object-cover ${className}`.trim()}
            priority={false}
          />
        ) : (
          <div className="absolute inset-0 bg-slate-900/60" aria-hidden />
        )}
      </div>
    );
  }

  if (videoFailed) {
    return (
      <div ref={wrapRef} className={fill ? "absolute inset-0 overflow-hidden" : "relative block h-full w-full overflow-hidden"}>
        {poster ? (
          fill ? (
            <Image
              src={poster}
              alt={alt}
              fill
              sizes={sizes}
              className={`object-cover ${className}`.trim()}
              priority={false}
            />
          ) : (
            <Image
              src={poster}
              alt={alt}
              width={1200}
              height={800}
              sizes={sizes}
              className={`object-cover ${className}`.trim()}
              priority={false}
            />
          )
        ) : (
          <div className={`absolute inset-0 bg-slate-900/75 ${fill ? "" : "relative min-h-[120px]"}`} aria-hidden />
        )}
        <div className="pointer-events-auto absolute inset-0 flex items-end justify-center p-2 pb-3">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-black/65 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-wide text-amber-200/95 underline-offset-2 hover:text-amber-100"
          >
            Open clip (HEVC/MOV)
          </a>
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={fill ? "absolute inset-0" : "relative block h-full w-full"}>
      <video
        ref={videoRef}
        src={src}
        aria-label={alt}
        title={alt}
        className={videoClass}
        muted={videoMuted}
        loop={videoLoop}
        autoPlay={videoAutoPlay}
        playsInline={videoPlaysInline}
        controls={videoControls}
        preload={videoControls ? "metadata" : "none"}
        poster={poster}
        onError={() => setVideoFailed(true)}
      />
    </div>
  );
}

export function MediaCover({
  src,
  alt,
  fill,
  className = "",
  sizes = "100vw",
  priority,
  fallbackSrc,
  poster,
  lazyVideo,
  videoMuted = true,
  videoLoop = true,
  videoAutoPlay = true,
  videoPlaysInline = true,
  videoControls = false,
}: MediaCoverProps) {
  const effectiveLazy =
    lazyVideo !== undefined ? lazyVideo : !priority;

  if (isVideoSrc(src)) {
    return (
      <LazyVideoCover
        key={src}
        src={src}
        alt={alt}
        fill={fill}
        className={className}
        sizes={sizes}
        priority={priority}
        poster={poster}
        lazyVideo={effectiveLazy}
        videoMuted={videoMuted}
        videoLoop={videoLoop}
        videoAutoPlay={videoAutoPlay}
        videoPlaysInline={videoPlaysInline}
        videoControls={videoControls}
      />
    );
  }

  if (isHeicSrc(src)) {
    const safeSrc = fallbackSrc || src;
    if (fill) {
      return (
        <Image
          src={safeSrc}
          alt={alt}
          fill
          sizes={sizes}
          className={className}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
        />
      );
    }
    return (
      <Image
        src={safeSrc}
        alt={alt}
        width={1200}
        height={800}
        sizes={sizes}
        className={className}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={className}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      sizes={sizes}
      className={className}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
    />
  );
}
