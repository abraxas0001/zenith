"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ConnectivityCorridor } from "./ConnectivityCorridor";

export function LuxuryConnectivityTeaser() {
  return (
    <section className="w-full px-4 py-10 sm:px-5 md:px-8 md:py-14" aria-labelledby="corridor-teaser-title">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8%" }}
        transition={{ duration: 0.45 }}
      >
        <p className="lux-eyebrow" id="corridor-teaser-title">
          Connectivity
        </p>
        <h2 className="font-serif-display mt-2 max-w-xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Corridor context on a real basemap.
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          OpenStreetMap with approximate site pins; NIMZ is shown as an illustrative policy belt, not a single landmark.
        </p>
      </motion.div>

      <motion.div
        className="mt-6 overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02] p-3 sm:p-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-5%" }}
        transition={{ duration: 0.5, delay: 0.08 }}
      >
        <ConnectivityCorridor />
        <div className="mt-4 flex justify-end">
          <Link href="/connectivity" className="lux-btn lux-btn-gold-outline text-[0.62rem]">
            Full corridor
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
