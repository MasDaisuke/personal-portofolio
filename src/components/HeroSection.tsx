"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight,
  Camera,
  Sparkles,
  MapPin,
  Globe2,
  Eye,
  Heart,
  Layers,
  ExternalLink,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { cn, formatCompactNumber } from "@/lib/utils";

interface HeroSectionProps {
  totalViews: number;
  totalLikes: number;
  totalProjects: number;
  totalAssets: number;
  dbConnected: boolean;
}

export function HeroSection({
  totalViews,
  totalLikes,
  totalProjects,
  totalAssets,
  dbConnected,
}: HeroSectionProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [portraitIdx, setPortraitIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const activePortrait = PROFILE.portraits[portraitIdx];

  return (
    <section
      id="hero"
      className="relative scroll-mt-24 pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* Top Optical Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-400/15 bg-[#040b18]/75 px-4 py-2.5 backdrop-blur-md"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/12 border border-sky-400/30 px-3 py-1 font-mono text-[11px] font-medium text-sky-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              AVAILABLE FOR PROJECTS
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              {PROFILE.location}
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] text-slate-400">
            <span className="hidden md:inline text-sky-400/80">
              {PROFILE.coordinates}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="h-3.5 w-3.5 text-sky-400" />
              ID · EN · JPN
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-sky-300/90">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  dbConnected ? "bg-emerald-400" : "bg-sky-400"
                )}
              />
              {dbConnected ? "SUPABASE LIVE" : "ARCHIVE SYNC"}
            </span>
          </div>
        </motion.div>

        {/* Main Split Cinematic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Kinetic Typography & Positioning */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="space-y-3"
            >
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-sky-400 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Visual Direction · Photography · Design Systems
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.04] tracking-tight text-white">
                RASENDRIYO{" "}
                <span className="block text-gradient-blue mt-1">
                  RESWARA IRIAWANTO
                </span>
              </h1>

              {/* Kinetic Role Cycler */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                  ROLE //
                </span>
                <div className="relative h-9 min-w-[240px] overflow-hidden rounded-lg border border-sky-400/25 bg-blue-950/50 px-3.5 flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PROFILE.roles[roleIdx]}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="font-display text-sm sm:text-base font-semibold tracking-wide text-sky-200 leading-none"
                    >
                      {PROFILE.roles[roleIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="font-mono text-xs text-slate-500">
                  ({PROFILE.handle})
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300/90"
            >
              {PROFILE.bioShort}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#archive"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_36px_-6px_rgba(14,165,233,0.7)] transition-all hover:scale-[1.02] hover:brightness-110"
              >
                Jelajahi Seluruh Karya
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#mrt-spotlight"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-400/25 bg-[#07142b]/80 px-5 py-3.5 text-sm font-medium text-sky-100 backdrop-blur-md transition-all hover:border-sky-400/60 hover:bg-sky-500/15"
              >
                <Layers className="h-4 w-4 text-sky-400" />
                Case Study MRT Jakarta
              </a>

              <a
                href={PROFILE.contacts.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-xs font-mono uppercase tracking-wider text-slate-300 transition-colors hover:border-sky-400/40 hover:text-sky-200"
              >
                Behance
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </motion.div>

            {/* Telemetry Metrics Grid */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4"
            >
              <div className="glass-panel rounded-xl p-3.5">
                <div className="font-display text-2xl font-bold text-white">
                  {PROFILE.metrics.yearsCraft}
                  <span className="text-sky-400 text-sm ml-1">Thn</span>
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Camera & Editing
                </div>
              </div>

              <div className="glass-panel rounded-xl p-3.5">
                <div className="font-display text-2xl font-bold text-white">
                  {PROFILE.metrics.yearsIndustry}
                  <span className="text-sky-400 text-sm ml-1">Thn</span>
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Industri Kreatif
                </div>
              </div>

              <div className="glass-panel rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 font-display text-2xl font-bold text-white">
                  {totalProjects}
                  <span className="text-xs font-mono text-sky-400">
                    /{totalAssets}
                  </span>
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Proyek / Karya
                </div>
              </div>

              <div className="glass-panel rounded-xl p-3.5">
                <div className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
                  <span className="inline-flex items-center gap-1 text-sky-300">
                    <Eye className="h-3.5 w-3.5" />
                    {formatCompactNumber(totalViews)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-blue-300">
                    <Heart className="h-3.5 w-3.5 fill-sky-400/40 text-sky-400" />
                    {formatCompactNumber(totalLikes)}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Live Telemetry
                </div>
              </div>
            </motion.div>

            {/* Instagram Highlights Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-2 pt-1"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 mr-1">
                FOCUS FEED:
              </span>
              {PROFILE.instagramHighlights.map((hl) => (
                <a
                  key={hl.label}
                  href="#archive"
                  className="rounded-full border border-sky-400/15 bg-[#061124]/80 px-3 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-sky-400/45 hover:text-sky-200"
                >
                  #{hl.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive Futuristic Viewfinder Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="hud-frame glass-panel rounded-3xl p-3 sm:p-4">
              {/* Top Viewfinder Bar */}
              <div className="mb-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300/80">
                <span className="inline-flex items-center gap-1.5">
                  <Camera className="h-3.5 w-3.5 text-sky-400" />
                  VF-MODE // 0{portraitIdx + 1}
                </span>
                <span className="text-slate-400">{activePortrait.location}</span>
              </div>

              {/* Portrait Canvas */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-b from-[#071936] via-[#040d21] to-[#02050c]">
                {/* Scanline effect */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-20 bg-gradient-to-b from-sky-400/15 via-sky-400/5 to-transparent animate-scanline"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePortrait.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activePortrait.src}
                      alt={`${PROFILE.fullName} — ${activePortrait.label}`}
                      fill
                      preload={portraitIdx === 0}
                      fetchPriority={portraitIdx === 0 ? "high" : "auto"}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      quality={85}
                      className={cn(
                        "object-cover",
                        activePortrait.id === "editorial"
                          ? "object-center"
                          : "object-top"
                      )}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Gradient Overlay with EXIF HUD */}
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#02050c] via-[#02050c]/75 to-transparent p-4 pt-16">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400">
                    {activePortrait.exif}
                  </div>
                  <div className="mt-0.5 font-display text-base font-semibold text-white">
                    {activePortrait.role}
                  </div>
                </div>
              </div>

              {/* Interactive Persona Switcher */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {PROFILE.portraits.map((portrait, idx) => {
                  const active = idx === portraitIdx;
                  return (
                    <button
                      key={portrait.id}
                      type="button"
                      onClick={() => setPortraitIdx(idx)}
                      className={cn(
                        "rounded-xl px-2.5 py-2 text-left transition-all border cursor-pointer",
                        active
                          ? "bg-sky-500/18 border-sky-400/50 text-white shadow-[0_0_18px_-4px_rgba(56,189,248,0.45)]"
                          : "bg-[#050d1e]/80 border-sky-400/10 text-slate-400 hover:border-sky-400/30 hover:text-slate-200"
                      )}
                    >
                      <div className="font-mono text-[9px] uppercase tracking-widest text-sky-400">
                        0{idx + 1}
                      </div>
                      <div className="truncate text-[11px] font-semibold mt-0.5">
                        {portrait.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
