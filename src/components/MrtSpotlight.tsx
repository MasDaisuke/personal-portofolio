"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Palette, Maximize2, ArrowRight } from "lucide-react";
import { MRT_CHAPTERS, type GalleryImage } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface MrtSpotlightProps {
  onOpenMrtProject: (slug: string, startPhotoSrc?: string) => void;
}

const CHAPTER_TO_SLUG: Record<string, string> = {
  "01": "mrt-signage-naming-rights",
  "02": "mrt-tunneling-cp201-monas",
  "03": "mrt-social-media-implementation",
  "04": "mrt-social-media-implementation",
  "05": "mrt-social-media-implementation",
};

export function MrtSpotlight({ onOpenMrtProject }: MrtSpotlightProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeChapter = MRT_CHAPTERS[activeIdx];
  const targetSlug = CHAPTER_TO_SLUG[activeChapter.number] ?? "mrt-signage-naming-rights";

  return (
    <section id="mrt-spotlight" className="relative scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="hud-frame glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 overflow-hidden relative">
          {/* Ambient internal corporate blue glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]"
          />

          {/* Header */}
          <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-sky-400/15">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-blue-950/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300">
                <Building2 className="h-3.5 w-3.5" />
                Featured Case Study · Aug – Oct 2026
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                PT. MRT Jakarta{" "}
                <span className="text-gradient-blue">(Perseroda)</span>
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-300/85">
                Corporate Communication & Corporate Secretary Internship Output —
                5 topik dokumentasi editorial resmi dengan standar katalog
                perusahaan, Annual Report, dan publikasi media sosial.
              </p>
            </div>

            {/* Color Palette Telemetry */}
            <div className="flex items-center gap-3 rounded-2xl border border-sky-400/15 bg-[#030916]/85 px-4 py-3 self-start lg:self-auto">
              <Palette className="h-4 w-4 text-sky-400 shrink-0" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  Color Grading Swatches
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  {activeChapter.palette.map((hex) => (
                    <span
                      key={hex}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-200"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-sm border border-white/25"
                        style={{ backgroundColor: hex }}
                      />
                      {hex}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 5 Interactive Topic Selector Tabs */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {MRT_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={chapter.number}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "group text-left rounded-2xl p-3.5 border transition-all duration-250 cursor-pointer",
                    isActive
                      ? "bg-gradient-to-br from-blue-600/25 via-sky-500/15 to-[#06142c] border-sky-400/55 shadow-[0_0_24px_-6px_rgba(14,165,233,0.45)]"
                      : "bg-[#040b18]/75 border-sky-400/12 hover:border-sky-400/35 hover:bg-blue-950/35"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-display text-lg font-bold",
                        isActive ? "text-sky-300" : "text-slate-500 group-hover:text-sky-400"
                      )}
                    >
                      {chapter.number}.
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {chapter.photos.length} frames
                    </span>
                  </div>
                  <div
                    className={cn(
                      "mt-1.5 text-xs font-semibold leading-snug line-clamp-2",
                      isActive ? "text-white" : "text-slate-300"
                    )}
                  >
                    {chapter.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter.number}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="mt-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400">
                    TOPIC {activeChapter.number} {"//"} {activeChapter.subtitle}
                  </span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    {activeChapter.title}
                  </h3>
                  <p className="mt-1.5 max-w-3xl text-sm text-slate-300/85 leading-relaxed">
                    {activeChapter.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenMrtProject(targetSlug)}
                  className="inline-flex items-center gap-2 self-start md:self-center rounded-xl border border-sky-400/35 bg-sky-500/12 px-4 py-2.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/22 transition-colors shrink-0 cursor-pointer"
                >
                  Buka Case Study Penuh
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Photo Strip */}
              <div
                className={cn(
                  "grid gap-4",
                  activeChapter.photos.length >= 5
                    ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                    : activeChapter.photos.length === 4
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                      : activeChapter.photos.length === 3
                        ? "grid-cols-1 sm:grid-cols-3"
                        : "grid-cols-1 sm:grid-cols-2"
                )}
              >
                {activeChapter.photos.map((photo: GalleryImage, pIdx: number) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => onOpenMrtProject(targetSlug, photo.src)}
                    className="group relative overflow-hidden rounded-2xl border border-sky-400/18 bg-[#030916] text-left transition-all hover:border-sky-400/55 hover:shadow-[0_16px_40px_-14px_rgba(14,165,233,0.4)] cursor-pointer"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden">
                      <Image
                        src={photo.src}
                        alt={photo.caption}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 22vw"
                        quality={85}
                        className="object-cover transition-transform duration-700 group-hover:scale-106"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#02050c] via-transparent to-transparent opacity-90" />
                      <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-lg bg-[#02050c]/75 border border-sky-400/30 text-sky-300 opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 p-3">
                        <span className="block font-mono text-[9px] text-sky-400/90">
                          FRAME 0{pIdx + 1}
                        </span>
                        <span className="mt-0.5 block text-xs font-medium leading-snug text-white line-clamp-2">
                          {photo.caption}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
