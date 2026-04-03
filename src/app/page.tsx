import { Brochures } from "@/components/sections/Brochures";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Disclaimer } from "@/components/sections/Disclaimer";
import { AnimatedSection } from "@/components/motion/AnimatedSection";
import { Hero } from "@/components/sections/Hero";
import { InvestmentFlow } from "@/components/sections/InvestmentFlow";
import { Opportunity } from "@/components/sections/Opportunity";
import { ProofProjects } from "@/components/sections/ProofProjects";
import { PropertyShowcase } from "@/components/sections/PropertyShowcase";
import { WhyZenith } from "@/components/sections/WhyZenith";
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
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 md:gap-8 md:px-6 md:py-10">
        <AnimatedSection>
          <Hero />
        </AnimatedSection>
        <AnimatedSection delay={0.05}>
          <Opportunity />
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <PropertyShowcase />
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <InvestmentFlow />
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <WhyZenith />
        </AnimatedSection>
        <AnimatedSection delay={0.25}>
          <ProofProjects />
        </AnimatedSection>
        <AnimatedSection delay={0.3}>
          <Brochures />
        </AnimatedSection>
        <AnimatedSection delay={0.35}>
          <Disclaimer />
        </AnimatedSection>
        <AnimatedSection delay={0.4}>
          <ContactCTA />
        </AnimatedSection>
      </main>
    </div>
  );
}
