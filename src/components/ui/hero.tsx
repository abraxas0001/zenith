"use client";

import { useRef } from "react";
import { MeshGradient, PulsingBorder } from "@paper-design/shaders-react";
import { motion } from "framer-motion";

export const HERO_SHADER_FILTER_PREFIX = "zh-hero";
const FILTER_PREFIX = HERO_SHADER_FILTER_PREFIX;

export function HeroShaderFilters() {
  return (
    <svg className="pointer-events-none absolute h-0 w-0" aria-hidden>
      <defs>
        <filter id={`${FILTER_PREFIX}-glass`} x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence baseFrequency="0.005" numOctaves="1" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0.3" />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0.02
                    0 1 0 0 0.02
                    0 0 1 0 0.05
                    0 0 0 0.9 0"
            result="tint"
          />
        </filter>
        <filter id={`${FILTER_PREFIX}-gooey`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="gooey"
          />
          <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
        </filter>
        <filter id={`${FILTER_PREFIX}-logo-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`${FILTER_PREFIX}-logo-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d4a574" />
        </linearGradient>
        <linearGradient id={`${FILTER_PREFIX}-text-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#06b6d4" />
          <stop offset="55%" stopColor="#f4d03f" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <filter id={`${FILTER_PREFIX}-text-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}

export function HeroMeshBackground({ className }: { className?: string }) {
  return (
    <div className={className}>
      {/* Base layer — Paper showcase palette */}
      <MeshGradient
        className="absolute inset-0 size-full"
        fit="cover"
        speed={0.3}
        colors={["#000000", "#06b6d4", "#0891b2", "#164e63", "#f97316"]}
        distortion={0.38}
        swirl={0.2}
        grainMixer={0.1}
        grainOverlay={0.06}
      />
      {/* Secondary layer — higher-key mesh (wireframe-style energy via grain + contrast) */}
      <MeshGradient
        className="absolute inset-0 size-full opacity-[0.6]"
        fit="cover"
        speed={0.2}
        colors={["#000000", "#ffffff", "#06b6d4", "#f97316"]}
        distortion={0.48}
        swirl={0.26}
        grainMixer={0.18}
        grainOverlay={0.09}
      />
    </div>
  );
}

/** Full-screen reference layout (nav + hero). Use `HeroShaderFilters` + `HeroMeshBackground` inside site `Hero` for production. */
export default function ShaderShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  const sparkleOffsets = [
    { left: "24%", top: "32%" },
    { left: "38%", top: "44%" },
    { left: "52%", top: "28%" },
    { left: "61%", top: "51%" },
    { left: "72%", top: "36%" },
    { left: "45%", top: "58%" },
  ];

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-black">
      <HeroShaderFilters />
      <HeroMeshBackground className="absolute inset-0" />

      <header className="relative z-20 flex items-center justify-between p-6">
        <motion.div
          className="group relative flex cursor-pointer items-center"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <motion.svg
            fill="currentColor"
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
            className="size-10 text-white transition-all duration-300 group-hover:drop-shadow-lg"
            style={{ filter: `url(#${FILTER_PREFIX}-logo-glow)` }}
            whileHover={{
              fill: `url(#${FILTER_PREFIX}-logo-grad)`,
              rotate: [0, -2, 2, 0],
              transition: {
                fill: { duration: 0.3 },
                rotate: { duration: 0.6, ease: "easeInOut" },
              },
            }}
          >
            <motion.path
              d="M15 85V15h12l18 35 18-35h12v70h-12V35L45 70h-10L17 35v50H15z"
              initial={{ pathLength: 1 }}
              whileHover={{
                pathLength: [1, 0, 1],
                transition: { duration: 1.2, ease: "easeInOut" },
              }}
            />
          </motion.svg>

          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {sparkleOffsets.map((pos, i) => (
              <motion.div
                key={i}
                className="absolute size-1 rounded-full bg-white/60"
                style={{ left: pos.left, top: pos.top }}
                animate={{
                  y: [-10, -20, -10],
                  x: [0, (i % 3) * 4 - 4, 0],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        </motion.div>

        <nav className="flex items-center space-x-2">
          <a
            href="#"
            className="rounded-full px-3 py-2 text-xs font-light text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white"
          >
            Features
          </a>
          <a
            href="#"
            className="rounded-full px-3 py-2 text-xs font-light text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white"
          >
            Pricing
          </a>
          <a
            href="#"
            className="rounded-full px-3 py-2 text-xs font-light text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white"
          >
            Docs
          </a>
        </nav>

        <div
          className="relative flex items-center group"
          style={{ filter: `url(#${FILTER_PREFIX}-gooey)` }}
        >
          <button
            type="button"
            className="absolute right-0 z-0 flex h-8 -translate-x-10 cursor-pointer items-center justify-center rounded-full bg-white px-2.5 py-2 text-xs font-normal text-black transition-all duration-300 group-hover:-translate-x-[4.75rem] hover:bg-white/90"
          >
            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </button>
          <button
            type="button"
            className="z-10 flex h-8 cursor-pointer items-center rounded-full bg-white px-6 py-2 text-xs font-normal text-black transition-all duration-300 hover:bg-white/90"
          >
            Login
          </button>
        </div>
      </header>

      <main className="absolute bottom-8 left-8 z-20 max-w-2xl">
        <div className="text-left">
          <motion.div
            className="relative mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm"
            style={{ filter: `url(#${FILTER_PREFIX}-glass)` }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="absolute left-1 right-1 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
            <span className="relative z-10 text-sm font-medium tracking-wide text-white/90">
              ✨ New Paper Shaders Experience
            </span>
          </motion.div>

          <motion.h1
            className="mb-6 text-6xl font-bold leading-none tracking-tight text-white md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.span
              className="mb-2 block text-4xl font-light tracking-wider text-white/90 md:text-5xl lg:text-6xl"
              style={{
                background: `linear-gradient(135deg, #ffffff 0%, #06b6d4 30%, #f97316 70%, #ffffff 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                backgroundSize: "200% 200%",
                filter: `url(#${FILTER_PREFIX}-text-glow)`,
              }}
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            >
              Beautiful
            </motion.span>
            <span className="block font-black text-white drop-shadow-2xl">Shader</span>
            <span className="block font-light italic text-white/80">Experiences</span>
          </motion.h1>

          <motion.p
            className="mb-8 max-w-xl text-lg font-light leading-relaxed text-white/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Create stunning visual experiences with our advanced shader technology. Interactive lighting, smooth
            animations, and beautiful effects that respond to your every move.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <motion.button
              type="button"
              className="cursor-pointer rounded-full border-2 border-white/30 bg-transparent px-10 py-4 text-sm font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10 hover:text-cyan-100"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Pricing
            </motion.button>
            <motion.button
              type="button"
              className="cursor-pointer rounded-full bg-gradient-to-r from-cyan-500 to-orange-500 px-10 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:from-cyan-400 hover:to-orange-400 hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </motion.button>
          </motion.div>
        </div>
      </main>

      <div className="absolute bottom-8 right-8 z-30">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <PulsingBorder
            colors={["#06b6d4", "#0891b2", "#f97316", "#fbbf24", "#ffffff"]}
            colorBack="#00000000"
            speed={1.5}
            roundness={1}
            thickness={0.1}
            softness={0.2}
            intensity={0.45}
            bloom={0.35}
            spots={5}
            spotSize={0.1}
            pulse={0.1}
            smoke={0.5}
            smokeSize={0.65}
            scale={0.65}
            rotation={0}
            fit="contain"
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
            }}
          />

          <motion.svg
            className="absolute inset-0 size-full"
            viewBox="0 0 100 100"
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            style={{ transform: "scale(1.6)" }}
          >
            <defs>
              <path
                id={`${FILTER_PREFIX}-circle`}
                d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
              />
            </defs>
            <text className="fill-white/80 text-[10px] font-medium">
              <textPath href={`#${FILTER_PREFIX}-circle`} startOffset="0%">
                Zenith Farmsteads • Premium land • Zaheerabad & Hallikhed •
              </textPath>
            </text>
          </motion.svg>
        </div>
      </div>
    </div>
  );
}
