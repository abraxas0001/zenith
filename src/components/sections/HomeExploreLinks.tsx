import Link from "next/link";

const links = [
  { href: "/projects", label: "Projects", sub: "Deals & proof" },
  { href: "/connectivity", label: "Connectivity", sub: "Map & reach" },
  { href: "/about", label: "About", sub: "Why Zenith" },
] as const;

export function HomeExploreLinks() {
  return (
    <nav
      className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4 md:gap-3 md:pt-5"
      aria-label="Explore"
    >
      {links.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-xl border border-white/10 bg-black/25 px-2 py-3 text-center transition hover:border-amber-200/30 hover:bg-black/40 md:px-3 md:py-3.5"
        >
          <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-white md:text-xs">
            {item.label}
          </span>
          <span className="mt-0.5 block text-[0.58rem] text-slate-400 md:text-[0.62rem]">{item.sub}</span>
        </Link>
      ))}
    </nav>
  );
}
