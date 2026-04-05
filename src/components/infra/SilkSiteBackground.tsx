"use client";

import dynamic from "next/dynamic";

const Silk = dynamic(() => import("@/components/Silk"), { ssr: false });

export function SilkSiteBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] size-full min-h-[100dvh] overflow-hidden"
      style={{ width: "100%", height: "100%" }}
      aria-hidden
    >
      <div className="h-full w-full opacity-[0.52]">
        <Silk
          speed={4.2}
          scale={1}
          color="#8B8494"
          noiseIntensity={1.15}
          rotation={0}
        />
      </div>
      <div className="absolute inset-0 bg-[#050912]/48" />
    </div>
  );
}
