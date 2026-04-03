import type { Metadata } from "next";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a Zenith site visit or request full project details and pricing context.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 md:px-6 md:py-10">
      <section className="section-card gradient-accent p-8">
        <p className="vintage-label">Contact</p>
        <h1 className="display-font mt-3 text-3xl font-bold tracking-tight text-foreground">
          Contact Zenith
        </h1>
        <p className="mt-2 text-muted">
          Reach us to schedule a site visit or request full project details.
        </p>
      </section>
      <ContactCTA />
    </main>
  );
}
