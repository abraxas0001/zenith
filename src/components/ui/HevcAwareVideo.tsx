"use client";

import { useState } from "react";

type HevcAwareVideoProps = {
  src: string;
  poster?: string;
  title?: string;
  className?: string;
};

/**
 * iPhone MOV files are often HEVC — Chrome/Firefox on Windows often cannot decode them.
 * On error, show poster + open-in-new-tab so users can still view the file (e.g. Safari/VLC).
 */
export function HevcAwareVideo({ src, poster, title, className = "" }: HevcAwareVideoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`relative aspect-video w-full overflow-hidden rounded-xl bg-black/50 ${className}`.trim()}>
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element -- intentional fallback when video fails
          <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        ) : (
          <div className="absolute inset-0 bg-slate-900/90" aria-hidden />
        )}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
          <p className="max-w-sm text-sm leading-snug text-white/95">
            This clip is <span className="font-semibold text-amber-200/95">MOV / HEVC</span>. Your browser may not play it
            inline (common on Windows Chrome).
          </p>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            Open or download clip
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`.trim()}>
      <video
        src={src}
        controls
        preload="metadata"
        poster={poster}
        playsInline
        title={title}
        className="aspect-video w-full object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
