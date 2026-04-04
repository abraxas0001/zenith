"use client";

import { useCallback, useRef } from "react";

type BorderGlowProps = {
  children: React.ReactNode;
  className?: string;
  edgeSensitivity?: number;
  glowColor?: string;
};

function parseHsl(hslStr: string) {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) {
    return { h: 42, s: 80, l: 70 };
  }
  return { h: Number(match[1]), s: Number(match[2]), l: Number(match[3]) };
}

export function BorderGlow({
  children,
  className = "",
  edgeSensitivity = 30,
  glowColor = "42 80 70",
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) {
        return;
      }

      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dx = x - cx;
      const dy = y - cy;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      const proximity = Math.min(
        100,
        Math.max(
          0,
          (100 * (Math.min(x, rect.width - x, y, rect.height - y) + edgeSensitivity)) /
            Math.max(rect.width, rect.height),
        ),
      );

      card.style.setProperty("--cursor-angle", `${angle}deg`);
      card.style.setProperty("--edge-proximity", `${100 - proximity}`);
    },
    [edgeSensitivity],
  );

  const { h, s, l } = parseHsl(glowColor);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`border-glow-card ${className}`}
      style={
        {
          "--glow-base": `hsl(${h} ${s}% ${l}% / 0.85)`,
        } as React.CSSProperties
      }
    >
      <span className="edge-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  );
}
