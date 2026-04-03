import { siteContent } from "@/data/siteContent";

export function Hero() {
  return (
    <section className="section-card hero-frame gradient-accent relative overflow-hidden p-8 md:p-12">
      <div className="hero-orb left" />
      <div className="hero-orb right" />
      <div className="hero-grain" />
      <div className="relative z-10 space-y-7">
        <p className="animate-float-up vintage-label">
          {siteContent.brand.name}
        </p>
        <h1 className="display-font animate-float-up max-w-5xl text-3xl font-bold tracking-tight text-foreground md:text-6xl md:leading-[1.05]">
          {siteContent.hero.title}
        </h1>
        <p className="animate-float-up max-w-2xl text-base text-muted md:text-lg">
          {siteContent.hero.subtitle}
        </p>
        <div className="animate-float-up flex flex-wrap gap-3">
          <a
            href={siteContent.brand.primaryCtaHref}
            className="btn btn-primary"
          >
            {siteContent.brand.primaryCtaLabel}
          </a>
          <a
            href={siteContent.brand.secondaryCtaHref}
            className="btn btn-secondary"
          >
            {siteContent.brand.secondaryCtaLabel}
          </a>
        </div>
        <div className="grid gap-3 pt-4 sm:grid-cols-3">
          {siteContent.hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="estate-card p-4"
            >
              <p className="vintage-label text-xs text-muted">
                {stat.label}
              </p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
