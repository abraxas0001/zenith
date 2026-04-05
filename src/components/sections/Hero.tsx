"use client";

import { motion } from "framer-motion";
import { PulsingBorder } from "@paper-design/shaders-react";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { ZenithEditorialMark } from "@/components/brand/ZenithEditorialMark";
import {
  HeroMeshBackground,
  HeroShaderFilters,
  HERO_SHADER_FILTER_PREFIX,
} from "@/components/ui/hero";
import { siteContent } from "@/data/siteContent";

const ORB_TEXT_PATH_ID = `${HERO_SHADER_FILTER_PREFIX}-zenith-orb`;

export function Hero() {
  const floatingStats = [
    { label: "Projects", target: 10, suffix: "+" },
    { label: "Plots sold", target: 500, suffix: "+" },
    { label: "Acres", target: 4000, suffix: "+" },
  ];

  const fp = HERO_SHADER_FILTER_PREFIX;

  return (
    <section className="relative min-h-[min(100dvh,680px)] overflow-hidden rounded-2xl border border-white/10 bg-black md:min-h-[min(92dvh,820px)] md:rounded-[28px]">
      <HeroShaderFilters />
      <HeroMeshBackground className="absolute inset-0" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,14,0.25),rgba(3,8,18,0.5)_40%,rgba(2,5,12,0.92)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,rgba(6,182,212,0.18),transparent_50%),radial-gradient(ellipse_at_85%_25%,rgba(249,115,22,0.14),transparent_48%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black/90 to-transparent" />

      <motion.div
        className="hero-banner-wordmark absolute right-5 top-6 z-20 flex max-w-[min(88%,24rem)] justify-end sm:right-6 md:right-12 md:top-10 md:max-w-none"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <ZenithEditorialMark variant="hero" />
      </motion.div>

      <div className="relative z-20 flex min-h-[min(100dvh,680px)] flex-col justify-end gap-5 p-4 pb-7 sm:gap-6 sm:p-5 md:min-h-[min(92dvh,820px)] md:gap-7 md:p-10 md:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="space-y-4 md:space-y-6"
        >
          <h1 className="hero-shader-headline max-w-5xl leading-[0.98]">
            <motion.span
              className="font-hero-shader-sans mb-1 block bg-clip-text text-[clamp(1.35rem,5.2vw,3.25rem)] font-light tracking-[0.08em] text-transparent md:mb-2"
              style={{
                backgroundImage: `linear-gradient(135deg, #ffffff 0%, #06b6d4 28%, #f4d03f 62%, #ffffff 100%)`,
                backgroundSize: "220% 220%",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                filter: `url(#${fp}-text-glow)`,
              }}
              initial={{ opacity: 0, y: 22 }}
              animate={{
                opacity: 1,
                y: 0,
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                opacity: { delay: 0.12, duration: 0.65, ease: "easeOut" },
                y: { delay: 0.12, duration: 0.65, ease: "easeOut" },
                backgroundPosition: { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
              }}
            >
              Land That
            </motion.span>

            <motion.span
              className="display-font block text-[clamp(2.35rem,9.2vw,5.85rem)] font-black tracking-tight text-white drop-shadow-[0_4px_48px_rgba(0,0,0,0.45)]"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.62, ease: "easeOut" }}
            >
              Reads Like
            </motion.span>

            <motion.span
              className="font-hero-shader-sans mt-0.5 block text-[clamp(1.65rem,6.2vw,4.1rem)] font-light italic tracking-tight text-white/85"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.6, ease: "easeOut" }}
            >
              A{" "}
              <span className="bg-gradient-to-r from-[#fde68a] via-[#f4d03f] to-[#eab308] bg-clip-text font-medium not-italic text-transparent drop-shadow-[0_0_24px_rgba(234,179,8,0.35)]">
                Premium
              </span>{" "}
              Asset.
            </motion.span>
          </h1>

          <motion.p
            className="relative max-w-xl rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-light leading-relaxed text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md md:px-5 md:py-4 md:text-lg md:leading-relaxed"
            style={{ filter: `url(#${fp}-glass)` }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            <span className="absolute left-4 right-4 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent md:left-5 md:right-5" />
            <span className="relative z-[1]">
              Group-deal agri-land near{" "}
              <span className="zenith-locale-name">Zaheerabad</span> and{" "}
              <span className="zenith-locale-name">Hallikhed</span>, presented with site-first clarity and premium
              diligence signals.
            </span>
          </motion.p>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-2.5 sm:gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52, duration: 0.45 }}
        >
          <motion.a
            href={siteContent.brand.primaryCtaHref}
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-orange-500 px-8 py-3.5 text-center text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_12px_40px_rgba(6,182,212,0.28)] transition-all duration-300 hover:from-cyan-400 hover:to-orange-400 hover:shadow-[0_16px_48px_rgba(249,115,22,0.22)] sm:w-auto sm:px-10 sm:py-4"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Schedule Site Visit
          </motion.a>
          <motion.a
            href="/projects"
            className="inline-flex w-full items-center justify-center rounded-full border-2 border-white/30 bg-transparent px-8 py-3.5 text-center text-[0.62rem] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10 hover:text-cyan-50 sm:w-auto sm:px-10 sm:py-4"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Projects
          </motion.a>
        </motion.div>

        <motion.div
          className="-mx-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 md:mx-0 md:max-w-2xl md:flex-wrap md:overflow-visible"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.62, duration: 0.5 }}
        >
          {floatingStats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-[42%] shrink-0 snap-start rounded-xl border border-white/15 bg-black/45 px-3 py-2.5 shadow-[0_0_24px_rgba(6,182,212,0.06)] backdrop-blur-md sm:min-w-0 sm:flex-1 md:rounded-2xl md:px-4 md:py-3"
            >
              <p className="text-[0.58rem] uppercase tracking-[0.12em] text-slate-300">{stat.label}</p>
              <p className="mt-0.5 text-base font-semibold text-white md:text-xl">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-5 right-4 z-30 hidden sm:block md:bottom-8 md:right-8">
        <div className="relative flex h-16 w-16 items-center justify-center md:h-20 md:w-20">
          <PulsingBorder
            colors={["#06b6d4", "#0891b2", "#f97316", "#fbbf24", "#ffffff"]}
            colorBack="#00000000"
            speed={1.35}
            roundness={1}
            thickness={0.1}
            softness={0.22}
            intensity={0.42}
            bloom={0.32}
            spots={5}
            spotSize={0.12}
            pulse={0.12}
            smoke={0.45}
            smokeSize={0.62}
            scale={0.62}
            rotation={0}
            fit="contain"
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
            }}
          />
          <motion.svg
            className="absolute inset-0 size-full"
            viewBox="0 0 100 100"
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            style={{ transform: "scale(1.55)" }}
            aria-hidden
          >
            <defs>
              <path id={ORB_TEXT_PATH_ID} d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-white/75 text-[9px] font-medium md:text-[10px]">
              <textPath href={`#${ORB_TEXT_PATH_ID}`} startOffset="0%">
                Zenith • Land that reads like a premium asset • Farmsteads •
              </textPath>
            </text>
          </motion.svg>
        </div>
      </div>
    </section>
  );
}
