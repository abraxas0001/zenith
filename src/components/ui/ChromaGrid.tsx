"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";

import "./ChromaGrid.css";

export type ChromaGridItem = {
  image: string;
  title: string;
  subtitle?: string;
  handle?: string;
  borderColor?: string;
  gradient?: string;
  url?: string;
  location?: string;
};

type ChromaGridProps = {
  items: ChromaGridItem[];
  className?: string;
  radius?: number;
  columns?: number;
  rows?: number;
  damping?: number;
  fadeOut?: number;
  ease?: string;
};

export function ChromaGrid({
  items,
  className = "",
  radius = 300,
  columns = 3,
  rows = 2,
  damping = 0.45,
  fadeOut = 0.6,
  ease = "power3.out",
}: ChromaGridProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const setX = useRef<ReturnType<typeof gsap.quickSetter> | null>(null);
  const setY = useRef<ReturnType<typeof gsap.quickSetter> | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, "--x", "px");
    setY.current = gsap.quickSetter(el, "--y", "px");
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const moveTo = (x: number, y: number) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
      overwrite: true,
    });
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true,
    });
  };

  const handleCardClick = (url: string | undefined) => {
    if (!url) return;
    if (url.startsWith("/") && !url.startsWith("//")) {
      router.push(url);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  if (!items.length) return null;

  const colCount = Math.max(1, Math.min(columns, items.length));

  const isPlainSpotlight = className.includes("chroma-grid--spotlight-plain");

  return (
    <div
      ref={rootRef}
      className={`chroma-grid chroma-grid--wide ${className}`.trim()}
      style={
        {
          "--r": `${radius}px`,
          "--rows": rows,
          ...(isPlainSpotlight
            ? { "--spotlight-cols": colCount }
            : {
                gridTemplateColumns: `repeat(${colCount}, minmax(min(260px, 100%), 1fr))`,
              }),
        } as unknown as React.CSSProperties
      }
      onPointerMove={isPlainSpotlight ? undefined : handleMove}
      onPointerLeave={isPlainSpotlight ? undefined : handleLeave}
    >
      {items.map((c, i) => (
        <article
          key={`${c.title}-${i}`}
          role="link"
          tabIndex={0}
          className="chroma-card"
          onPointerMove={handleCardMove}
          onClick={() => handleCardClick(c.url)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick(c.url);
            }
          }}
          style={
            {
              "--card-border":
                c.borderColor ||
                (isPlainSpotlight ? "rgba(255, 255, 255, 0.4)" : "transparent"),
              "--card-gradient":
                c.gradient ||
                (isPlainSpotlight
                  ? "rgba(15, 23, 42, 0.55)"
                  : "linear-gradient(145deg, #334155, #000)"),
              cursor: c.url ? "pointer" : "default",
            } as React.CSSProperties
          }
        >
          <div className="chroma-img-wrapper">
            {/* eslint-disable-next-line @next/next/no-img-element -- radial mask + GSAP expect native img */}
            <img src={c.image} alt={c.title} loading="lazy" decoding="async" />
          </div>
          <footer className="chroma-info">
            <h3 className="name">{c.title}</h3>
            {c.handle ? <span className="handle">{c.handle}</span> : null}
            {c.subtitle ? <p className="role">{c.subtitle}</p> : null}
            {c.location ? <span className="location">{c.location}</span> : null}
          </footer>
        </article>
      ))}
      {!isPlainSpotlight ? (
        <>
          <div className="chroma-overlay" aria-hidden />
          <div ref={fadeRef} className="chroma-fade" aria-hidden />
        </>
      ) : null}
    </div>
  );
}

export default ChromaGrid;
