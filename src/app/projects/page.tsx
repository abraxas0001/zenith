import type { Metadata } from "next";
import { PropertyShowcase } from "@/components/sections/PropertyShowcase";
import { ProofProjects } from "@/components/sections/ProofProjects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Active group-deal properties and completed project references from Zenith Farmsteads & Homesteads.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 md:px-6 md:py-10">
      <section className="section-card gradient-accent p-8">
        <p className="vintage-label">Projects</p>
        <h1 className="display-font mt-3 text-3xl font-bold tracking-tight text-foreground">
          Zenith Projects
        </h1>
        <p className="mt-2 text-muted">
          Active group-deal opportunities and completed references.
        </p>
      </section>
      <PropertyShowcase />
      <ProofProjects />
    </main>
  );
}
