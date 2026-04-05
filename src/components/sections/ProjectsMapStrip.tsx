import { ZenithLocaleHeadline } from "@/components/brand/ZenithLocaleHeadline";
import { EmbeddedGoogleMap } from "@/components/ui/EmbeddedGoogleMap";
import { siteContent } from "@/data/siteContent";

export function ProjectsMapStrip() {
  return (
    <section className="w-full space-y-4" aria-label="Property locations on Google Maps">
      <div>
        <p className="vintage-label text-[0.62rem]">Live maps</p>
        <p className="mt-2 font-hero-shader-sans text-[0.62rem] font-medium uppercase tracking-[0.22em] text-white/55">
          Pin locations
        </p>
        <ZenithLocaleHeadline
          left="Buchenalli"
          right="Hallikhed"
          className="mt-1 text-xl md:text-2xl"
        />
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Same embeds as each property page. Zoom and satellite work inside the frame.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        {siteContent.properties.map((p) => (
          <div key={p.id} className="min-w-0 space-y-2">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-amber-200/90">
              {p.name}
            </p>
            <EmbeddedGoogleMap title={`${p.name} on Google Maps`} src={p.mapEmbedUrl} />
            <a
              href={p.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-semibold text-amber-200/80 hover:text-amber-100"
            >
              Open in Google Maps →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
