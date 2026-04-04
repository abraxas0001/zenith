"use client";

import Image from "next/image";
import { useState } from "react";

type DeckImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
} & (
  | { fill: true; width?: never; height?: never }
  | { fill?: false; width: number; height: number }
);

/**
 * Large deck / diagram PNGs: skip optimizer (avoids Sharp/Turbopack edge cases) and fall back to &lt;img&gt; if Next/Image errors.
 */
export function DeckImage({ src, alt, className = "", sizes, priority, ...rest }: DeckImageProps) {
  const [useNative, setUseNative] = useState(false);

  if (useNative) {
    if (rest.fill) {
      return (
        // eslint-disable-next-line @next/next/no-img-element -- last-resort when next/image fails on large PNGs
        <img
          src={src}
          alt={alt}
          className={`absolute inset-0 h-full w-full object-contain ${className}`.trim()}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      );
    }
    return (
      // eslint-disable-next-line @next/next/no-img-element -- last-resort when next/image fails on large PNGs
      <img
        src={src}
        alt={alt}
        width={rest.width}
        height={rest.height}
        className={className}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    );
  }

  if (rest.fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        className={className}
        sizes={sizes ?? "100vw"}
        priority={priority}
        onError={() => setUseNative(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={rest.width}
      height={rest.height}
      unoptimized
      className={className}
      sizes={sizes}
      priority={priority}
      onError={() => setUseNative(true)}
    />
  );
}
