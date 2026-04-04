"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";

const CorridorLeafletMap = dynamic(() => import("./CorridorLeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[220px] w-full items-center justify-center rounded-2xl border border-violet-500/25 bg-[#1a0a2e]/90 text-xs text-violet-200/80 md:min-h-[320px]">
      Loading map…
    </div>
  ),
});

export function CorridorReliefMap({ variant = "full" }: { variant?: "full" | "teaser" }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="leaflet"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full"
      >
        <CorridorLeafletMap variant={variant} />
      </motion.div>
    </AnimatePresence>
  );
}
