"use client";

import { useScreenSize } from "@/hooks/use-screen-size";
import { PixelTrail } from "@/components/ui/pixel-trail";
import { GooeyFilter } from "@/components/ui/gooey-filter";

function GooeyDemo() {
  const screenSize = useScreenSize();

  return (
    <div className="relative flex h-full min-h-[600px] w-full flex-col items-center justify-center gap-8 overflow-hidden rounded-3xl bg-black text-center text-pretty">
      <div
        aria-hidden="true"
        className="absolute inset-0 h-full w-full bg-cover bg-center opacity-70"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80')",
        }}
      />

      <GooeyFilter id="gooey-filter-pixel-trail" strength={5} />

      <div
        className="absolute inset-0 z-0"
        style={{ filter: "url(#gooey-filter-pixel-trail)" }}
      >
        <PixelTrail
          pixelSize={screenSize.lessThan("md") ? 24 : 32}
          fadeDuration={0}
          delay={500}
          pixelClassName="bg-white"
        />
      </div>

      <p className="z-10 w-[88%] text-4xl font-bold text-white sm:w-2/3 sm:text-6xl">
        Speaking things into existence
      </p>
    </div>
  );
}

export { GooeyDemo };
