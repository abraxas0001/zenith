"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { siteContent } from "@/data/siteContent";

const headlineLines = ["Land That", "Reads Like", "A Premium Asset."];

export function Hero() {
  const floatingStats = [
    { label: "Projects", target: 10, suffix: "+" },
    { label: "Plots sold", target: 500, suffix: "+" },
    { label: "Acres", target: 4000, suffix: "+" },
  ];

  return (
    <section className="hero-frame relative min-h-[min(100dvh,680px)] overflow-hidden rounded-2xl border border-slate-300/25 md:min-h-[min(92dvh,820px)] md:rounded-[28px]">
      <Image
        src={siteContent.hero.backdropImage}
        alt="Zenith premium land investment backdrop"
        fill
        priority
        className="object-cover scale-[1.04]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,9,21,0.08),rgba(6,12,22,0.38)_38%,rgba(3,7,15,0.88)_72%,rgba(3,6,12,0.96)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(236,206,149,0.2),transparent_42%),radial-gradient(circle_at_88%_16%,rgba(138,92,246,0.18),transparent_45%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#02050c]/95 to-transparent" />

      <div className="relative z-10 flex min-h-[min(100dvh,680px)] flex-col justify-end gap-5 p-4 pb-7 sm:gap-6 sm:p-5 md:min-h-[min(92dvh,820px)] md:gap-7 md:p-10 md:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="space-y-3 md:space-y-5"
        >
          <p className="vintage-label text-[0.64rem] text-[#efd3a3] md:text-[0.72rem]">
            Zenith Farmsteads & Homesteads
          </p>
          <h1 className="display-font max-w-5xl leading-[0.96] text-slate-50">
            {headlineLines.map((line, index) => (
              <motion.span
                key={line}
                className={`block ${index === 2 ? "text-[#f8e2bd]" : ""} text-[clamp(2.15rem,8.6vw,5.9rem)]`}
                initial={{ opacity: 0, y: 26, letterSpacing: "0.02em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.01em" }}
                transition={{ delay: 0.14 + index * 0.12, duration: 0.62, ease: "easeOut" }}
              >
                {line}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="max-w-xl text-sm leading-relaxed text-slate-100/92 md:text-lg"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            Group-deal agri-land near Zaheerabad and Hallikhed, presented with site-first clarity and premium diligence
            signals.
          </motion.p>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-2.5 sm:gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.45 }}
        >
          <BorderGlow className="w-full sm:w-auto">
            <a href={siteContent.brand.primaryCtaHref} className="btn btn-primary w-full sm:w-auto">
              Schedule Site Visit
            </a>
          </BorderGlow>
          <a href="/projects" className="btn btn-outline w-full sm:w-auto">
            Explore Projects
          </a>
        </motion.div>

        <motion.div
          className="-mx-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 md:mx-0 md:max-w-2xl md:flex-wrap md:overflow-visible"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.72, duration: 0.5 }}
        >
          {floatingStats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-[42%] shrink-0 snap-start rounded-xl border border-white/20 bg-black/45 px-3 py-2.5 backdrop-blur sm:min-w-0 sm:flex-1 md:rounded-2xl md:px-4 md:py-3"
            >
              <p className="text-[0.58rem] uppercase tracking-[0.12em] text-slate-300">{stat.label}</p>
              <p className="mt-0.5 text-base font-semibold text-white md:text-xl">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
