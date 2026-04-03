export function WhyZenith() {
  const points = [
    "35+ years of real-estate experience across Telangana, Andhra Pradesh, and Karnataka.",
    "4,000+ acres procured/developed through proprietary and client projects.",
    "Direct deal model with no middlemen, aiming for stronger investor value.",
    "Focus on sustainable land use and long-term ecological value.",
  ];

  return (
    <section className="section-card p-8">
      <p className="vintage-label">Why Zenith</p>
      <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        Why Choose Zenith
      </h2>
      <p className="mt-2 text-muted">
        A track record-led approach built for trust, transparency, and long-term
        value.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {points.map((point) => (
          <li
            key={point}
            className="estate-card p-4 text-sm text-muted"
          >
            <span className="text-foreground">{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
