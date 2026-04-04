type EmbeddedGoogleMapProps = {
  title: string;
  /** Google Maps embed URL (e.g. …&output=embed&t=h for hybrid satellite + labels, z=17+ for site-scale). */
  src: string;
  className?: string;
  /** Minimum height so the map is clearly visible above the fold. */
  minHeight?: string;
};

/**
 * Inline Google Map — explicit dimensions avoid collapsed iframes in CSS grid/flex.
 */
export function EmbeddedGoogleMap({
  title,
  src,
  className = "",
  minHeight = "min-h-[380px] h-[min(52vh,480px)]",
}: EmbeddedGoogleMapProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-[0_12px_40px_rgba(0,0,0,0.35)] ${className}`.trim()}
    >
      <iframe
        title={title}
        src={src}
        className={`block w-full border-0 ${minHeight} md:min-h-[420px] md:h-[min(55vh,520px)]`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
