import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { nimzFigures } from "@/data/nimzContent";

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
    <main className="page-main mx-auto w-full max-w-6xl space-y-5 px-3 py-5 sm:px-4 md:space-y-6 md:px-6 md:py-8">
      <section className="section-card gradient-accent p-4 md:p-8">
        <p className="vintage-label">Contact</p>
        <h1 className="display-font mt-3 text-3xl font-bold tracking-tight text-foreground">
          Contact Zenith
        </h1>
        <p className="mt-2 text-muted-foreground">
          Reach us to schedule a site visit or request full project details.
        </p>
      </section>
      <section className="section-card p-4 md:p-8">
        <p className="vintage-label">WhatsApp</p>
        <h2 className="display-font mt-3 text-xl font-semibold text-foreground md:text-2xl">
          Scan or click
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Same destination as our primary chat line — open WhatsApp on your phone or desktop.
        </p>
        <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-8">
          <figure className="shrink-0 text-center">
            <div className="relative mx-auto h-[180px] w-[180px] overflow-hidden rounded-2xl border border-white/15 bg-white p-2 md:h-[200px] md:w-[200px]">
              <Image
                src={nimzFigures.qr}
                alt="Zenith WhatsApp QR code"
                width={400}
                height={400}
                className="h-full w-full object-contain"
              />
            </div>
            <figcaption className="mt-2 text-xs text-muted-foreground">
              <a
                href="https://wa.me/917995248886"
                target="_blank"
                rel="noopener noreferrer"
                className="accent-link"
              >
                Scan or click to open WhatsApp
              </a>
            </figcaption>
          </figure>
          <div className="flex flex-1 flex-col gap-3 text-sm text-muted-foreground">
            <p>
              Prefer the full story first?{" "}
              <Link href="/nimz" className="accent-link">
                NIMZ investment context
              </Link>{" "}
              or{" "}
              <Link href="/projects" className="accent-link">
                Projects
              </Link>
              .
            </p>
            <a
              href="https://wa.me/917995248886"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-fit"
            >
              Open WhatsApp
            </a>
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
