import type { ReactNode } from "react";

const flow: { title: string; description: ReactNode }[] = [
  {
    title: "Step 1 - Discovery Call",
    description:
      "Understand your goals: pure investment, farmhouse use, or blended strategy.",
  },
  {
    title: "Step 2 - Guided Site Visit",
    description: (
      <>
        Compare <span className="zenith-locale-name">Buchenalli</span> and{" "}
        <span className="zenith-locale-name">Hallikhed</span> on-ground with route, terrain, and access review.
      </>
    ),
  },
  {
    title: "Step 3 - Due Diligence",
    description:
      "Review documents, pricing, timelines, and legal verification checkpoints.",
  },
  {
    title: "Step 4 - Group Deal Closure",
    description:
      "Finalize allotment with group pricing negotiation and execution support.",
  },
];

export function InvestmentFlow() {
  return (
    <section className="section-card p-4 md:p-8">
      <p className="vintage-label">Investor journey</p>
      <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        A smooth investor journey
      </h2>
      <p className="mt-2 text-muted-foreground">
        Clear steps, less friction, and transparent communication from inquiry to
        allotment.
      </p>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {flow.map((item) => (
          <article
            key={item.title}
            className="estate-card p-4"
          >
            <h3 className="font-semibold text-foreground">{item.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
