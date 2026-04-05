import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { Hero } from "@/components/sections/Hero";
import { HomeContactStrip } from "@/components/sections/HomeContactStrip";
import { HomeExploreLinks } from "@/components/sections/HomeExploreLinks";
import { PropertyStories } from "@/components/sections/PropertyStories";
import { siteContent } from "@/data/siteContent";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteContent.brand.name,
    url: "https://zenithfarmsteads.com",
    telephone: siteContent.contact.phone,
    description:
      "Agricultural land and open-plot investment opportunities in Buchenalli and Hallikhed.",
    sameAs: siteContent.proofProjects.map((project) => project.driveUrl),
  };

  return (
    <div className="min-h-screen bg-transparent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="page-main mx-auto flex w-full max-w-[min(100vw,1600px)] flex-col gap-5 px-4 py-4 sm:gap-6 sm:px-6 sm:py-5 md:gap-7 md:px-8 md:py-8">
        <AnimatedSection>
          <Hero />
        </AnimatedSection>
        <AnimatedSection delay={0.04}>
          <PropertyStories />
        </AnimatedSection>
        <AnimatedSection delay={0.08}>
          <HomeExploreLinks />
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <HomeContactStrip />
        </AnimatedSection>
      </main>
    </div>
  );
}
