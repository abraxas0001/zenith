"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { DottedSurface } from "@/components/ui/dotted-surface";

const INTRO_VISIBLE_MS = 2800;

export function SiteIntroOverlay() {
  const [showIntro, setShowIntro] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const t = window.setTimeout(() => setShowIntro(false), INTRO_VISIBLE_MS);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {showIntro ? (
        <motion.div
          key="site-intro-dotted"
          className="fixed inset-0 z-[60] overflow-hidden bg-[#050912]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: reduceMotion ? 1 : 1.06,
            filter: reduceMotion ? "none" : "blur(14px)",
          }}
          transition={{ duration: reduceMotion ? 0.35 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <DottedSurface className="z-0 opacity-[0.92]" />

          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#050912]/20 via-transparent to-[#050912]/85" />

          <div className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center px-6">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-6 left-1/2 h-[min(70vw,28rem)] w-[min(92vw,44rem)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(213,176,115,0.14),rgba(120,160,255,0.08),transparent_62%)] blur-[36px]"
            />

            <motion.div
              className="relative flex max-w-4xl flex-col items-center text-center"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0.2 : 0.75,
                ease: "easeOut",
              }}
            >
              <h1 className="display-font text-balance text-[clamp(2rem,6.5vw,4.25rem)] font-semibold leading-[1.05] tracking-[0.12em] text-[#f4f7ff] drop-shadow-[0_0_40px_rgba(120,160,220,0.25)]">
                ZENITH ESTATES
              </h1>
              <motion.p
                className="mt-5 max-w-md text-pretty text-[0.68rem] font-medium uppercase tracking-[0.38em] text-[#a8b6d6]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : 0.2, duration: 0.55 }}
              >
                Farmsteads &amp; Homesteads
              </motion.p>
            </motion.div>

            <span className="sr-only">Zenith Estates Farmsteads and Homesteads</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
