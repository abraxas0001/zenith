import type { Metadata } from "next";
import Link from "next/link";
import { MapExperience } from "@/components/sections/MapExperience";
import { ProjectsMapStrip } from "@/components/sections/ProjectsMapStrip";

export const metadata: Metadata = {
  title: "Connectivity",
  description:
    "Corridor map and travel context for Buchenalli, Hallikhed, Zaheerabad, and Hyderabad ORR.",
  alternates: {
    canonical: "/connectivity",
  },
};

export default function ConnectivityPage() {
  return (
    <main className="page-main mx-auto w-full max-w-[min(100vw,1600px)] space-y-6 px-4 py-6 sm:px-6 md:px-8 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <Link href="/" className="accent-link">
          ← Home
        </Link>
        <Link href="/projects" className="accent-link">
          Projects →
        </Link>
      </div>
      <MapExperience />
      <ProjectsMapStrip />
    </main>
  );
}
