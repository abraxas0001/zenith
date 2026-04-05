import { cn } from "@/lib/utils";

type ZenithEditorialMarkProps = {
  className?: string;
  variant?: "header" | "hero";
  showEstates?: boolean;
};

function ZMonogram({ id }: { id: string }) {
  return (
    <svg
      className="zenith-lockup__z-svg"
      viewBox="0 0 100 126"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="18%" y1="0%" x2="82%" y2="100%">
          <stop offset="0%" stopColor="#eedcb3" />
          <stop offset="22%" stopColor="#cda54e" />
          <stop offset="42%" stopColor="#a87e2e" />
          <stop offset="55%" stopColor="#dfc070" />
          <stop offset="74%" stopColor="#bb9435" />
          <stop offset="100%" stopColor="#906d22" />
        </linearGradient>
      </defs>
      <path
        d="M 0,0 H 100 V 5 L 16,121 H 96 V 118 H 100 V 126 H 0 V 121 L 84,5 H 4 V 8 H 0 Z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}

function HeaderMark() {
  return (
    <span className="zenith-header-mark">
      <span className="zenith-header-mark__word">
        <span className="zenith-header-mark__z">Z</span>
        <span className="zenith-header-mark__rest">ENITH</span>
      </span>
      <span className="zenith-header-mark__sub">ESTATES</span>
      <span className="sr-only">Zenith Estates</span>
    </span>
  );
}

export function ZenithEditorialMark({
  className,
  variant = "header",
  showEstates = true,
}: ZenithEditorialMarkProps) {
  if (variant === "header") {
    return <HeaderMark />;
  }

  const gradId = `z-mono-${variant}`;
  return (
    <span className={cn("zenith-hero-lockup", className)}>
      <span className="zenith-hero-lockup__row">
        <span className="zenith-hero-lockup__z" aria-hidden>
          <ZMonogram id={gradId} />
        </span>
        <span className="zenith-hero-lockup__enith">ENITH</span>
      </span>
      {showEstates && (
        <span className="zenith-hero-lockup__estates">ESTATES</span>
      )}
      <span className="sr-only">Zenith Estates</span>
    </span>
  );
}
