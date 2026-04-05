import { siteContent } from "@/data/siteContent";

export function Disclaimer() {
  return (
    <section className="section-card p-4 text-sm text-muted-foreground md:p-5">
      <p className="vintage-label">Information & Investment Disclaimer</p>
      <p className="mt-2 text-foreground">{siteContent.disclaimer}</p>
    </section>
  );
}
