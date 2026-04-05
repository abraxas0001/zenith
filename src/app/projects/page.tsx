import type { Metadata } from "next";
import Link from "next/link";
import { ZenithLocaleHeadline } from "@/components/brand/ZenithLocaleHeadline";
import { Brochures } from "@/components/sections/Brochures";
import { Disclaimer } from "@/components/sections/Disclaimer";
import { DeliveredProjectsSection } from "@/components/sections/DeliveredProjectsSection";
import { ProjectStoryFlow } from "@/components/sections/ProjectStoryFlow";
import { ProjectsChromaSpotlight } from "@/components/sections/ProjectsChromaSpotlight";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Active group-deal properties, market context, investor journey, and references from Zenith Farmsteads & Homesteads.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="page-main mx-auto w-full max-w-[min(100vw,1600px)] space-y-8 px-4 py-6 sm:px-6 md:space-y-10 md:px-8 md:py-8">
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(150deg,rgba(16,27,48,0.95),rgba(8,15,30,0.98))] p-5 md:p-8 lg:p-10">
        <p className="vintage-label">Projects</p>
        <ZenithLocaleHeadline
          left="Buchenalli"
          right="Hallikhed"
          as="p"
          className="mt-2 text-[clamp(1.35rem,4vw,2.25rem)] md:mt-2.5"
        />
        <h1 className="display-font mt-2 text-2xl font-bold tracking-tight text-foreground md:mt-3 md:text-4xl">
          Zenith Projects
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground md:text-base">
          Built for quick scrolling on phone: visual-first project context, compact cues, and one-tap deep dives.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          <Link href="/nimz" className="accent-link font-medium text-foreground">
            NIMZ investment context
          </Link>
          {" — "}
          land-use scale, pipeline hooks, and how we frame the corridor.
        </p>
      </section>
      <ProjectsChromaSpotlight />
      <ProjectStoryFlow />
      <DeliveredProjectsSection />
      <div id="brochures">
        <Brochures />
      </div>
      <Disclaimer />
    </main>
  );
}
