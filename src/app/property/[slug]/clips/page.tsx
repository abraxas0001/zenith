import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PropertyClipsGrid } from "@/components/sections/PropertyClipsGrid";
import { siteContent } from "@/data/siteContent";

type ClipsPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ClipsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = siteContent.properties.find((item) => item.id === slug);

  if (!property) {
    return {
      title: "Clips not found",
      description: "The requested clips page could not be found.",
    };
  }

  return {
    title: `${property.name} site clips`,
    description: `Walkthrough clips for ${property.name}.`,
    alternates: {
      canonical: `/property/${property.id}/clips`,
    },
  };
}

export default async function PropertyClipsPage({ params }: ClipsPageProps) {
  const { slug } = await params;
  const property = siteContent.properties.find((item) => item.id === slug);

  if (!property) notFound();

  const clips = property.clips ?? [];

  return (
    <main className="page-main mx-auto w-full max-w-6xl space-y-5 px-3 py-5 sm:px-4 md:space-y-6 md:px-6 md:py-8">
      <section className="overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(150deg,rgba(16,27,48,0.95),rgba(8,15,30,0.98))] p-4 md:p-6">
        <p className="vintage-label">Site clips</p>
        <h1 className="display-font mt-2 text-2xl font-semibold text-white md:text-4xl">{property.name}</h1>
        <p className="mt-2 text-sm text-slate-300">
          Clips are separated from the main property page to keep browsing light and fast.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={`/property/${property.id}`} className="btn btn-outline btn-sm">
            Back to property
          </Link>
          <a href={property.locationUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            Open location
          </a>
        </div>
      </section>

      <PropertyClipsGrid clips={clips} poster={property.shareImage} />
    </main>
  );
}
