import Link from "next/link";
import { ZenithLocaleHeadline } from "@/components/brand/ZenithLocaleHeadline";
import { siteContent } from "@/data/siteContent";

export function HomeContactStrip() {
  return (
    <section
      id="contact"
      className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#0f1a2e]/95 to-[#080f1c]/98 px-4 py-5 md:px-6 md:py-6"
    >
      <p className="vintage-label text-[0.62rem]">Next step</p>
      <h2 className="display-font mt-1 text-lg font-semibold text-white md:text-xl">
        Book a site visit
      </h2>
      <ZenithLocaleHeadline
        left="Buchenalli"
        right="Hallikhed"
        as="p"
        className="mt-1 text-[clamp(0.95rem,2.8vw,1.3rem)]"
      />
      <p className="mt-1 max-w-md text-xs text-slate-300 md:text-sm">{siteContent.contact.note}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/contact" className="btn btn-primary btn-sm">
          Full inquiry
        </Link>
        <a
          href={`tel:${siteContent.contact.phone.replace(/\s+/g, "")}`}
          className="btn btn-outline btn-sm"
        >
          Call
        </a>
      </div>
    </section>
  );
}
