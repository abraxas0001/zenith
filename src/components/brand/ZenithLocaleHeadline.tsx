import { cn } from "@/lib/utils";

type ZenithLocaleHeadlineProps = {
  left: string;
  right: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

/**
 * “Buchenalli & Hallikhed”-style headline: metallic gold place names + animated
 * cyan→gold ampersand (matches hero “Land That” energy).
 */
export function ZenithLocaleHeadline({
  left,
  right,
  className,
  as: Tag = "h2",
}: ZenithLocaleHeadlineProps) {
  return (
    <Tag className={cn("zenith-locale-title", className)}>
      <span className="zenith-locale-title__place">{left}</span>{" "}
      <span className="zenith-locale-title__amp" aria-hidden>
        &amp;
      </span>{" "}
      <span className="zenith-locale-title__place">{right}</span>
    </Tag>
  );
}
