import { siteContent } from "@/data/siteContent";

export function Disclaimer() {
  return (
    <section className="section-card p-5 text-sm text-muted">
      <p className="vintage-label">Information & Investment Disclaimer</p>
      <p className="mt-2 text-foreground">{siteContent.disclaimer}</p>
    </section>
  );
}
