import type { Metadata } from "next";
import { Disclaimer } from "@/components/sections/Disclaimer";
import { NimzDeckPage } from "@/components/sections/NimzDeckPage";
import { nimzContent } from "@/data/nimzContent";

export const metadata: Metadata = {
  title: nimzContent.pageTitle,
  description: nimzContent.pageSubtitle,
  alternates: {
    canonical: "/nimz",
  },
  openGraph: {
    title: nimzContent.pageTitle,
    description: nimzContent.pageSubtitle,
    url: "https://zenithfarmsteads.com/nimz",
  },
};

export default function NimzPage() {
  return (
    <main className="page-main w-full">
      <NimzDeckPage />
      <div className="mx-auto max-w-[min(100vw,1200px)] px-4 pb-8 md:px-8">
        <Disclaimer />
      </div>
    </main>
  );
}
