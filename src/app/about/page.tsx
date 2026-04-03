import type { Metadata } from "next";
import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Zenith Farmsteads & Homesteads curates group-deal agri-land opportunities with transparent process and due diligence.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const { about } = siteContent;

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 md:px-6 md:py-10">
      <section className="section-card gradient-accent p-8">
        <p className="vintage-label">About Zenith</p>
        <h1 className="display-font mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {about.headline}
        </h1>
        <p className="mt-3 max-w-3xl text-muted">{about.summary}</p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {about.pillars.map((pillar) => (
          <article key={pillar.title} className="estate-card p-6">
            <h2 className="text-lg font-semibold text-foreground">
              {pillar.title}
            </h2>
            <p className="mt-2 text-sm text-muted">{pillar.description}</p>
          </article>
        ))}
      </section>

      <section className="section-card p-8">
        <p className="vintage-label">The process</p>
        <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground">
          How we work
        </h2>
        <ol className="mt-4 space-y-3">
          {about.process.map((step, index) => (
            <li key={step.title} className="flex gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {step.title}
                </p>
                <p className="text-sm text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section-card p-8">
        <p className="vintage-label">Due diligence</p>
        <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground">
          Due diligence focus
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          {about.diligence.map((item) => (
            <li key={item}>
              <span className="text-foreground">- {item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-card cta-panel p-8">
        <p className="vintage-label">Next steps</p>
        <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight">
          Plan a site visit
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-amber-100/80">
          {siteContent.contact.note}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-light">
            Schedule a visit
          </Link>
          <Link href="/#brochures" className="btn btn-outline-light">
            View brochures
          </Link>
        </div>
      </section>
    </main>
  );
}
