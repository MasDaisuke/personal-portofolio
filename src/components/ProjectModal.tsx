"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Eye,
  ExternalLink,
  CheckCircle2,
  Wrench,
  Palette,
} from "lucide-react";
import type { PortfolioProject } from "@/data/portfolio";
import type { ProjectMetrics } from "@/lib/portfolio-service";
import { cn } from "@/lib/utils";

interface ProjectModalProps {
  project: PortfolioProject | null;
  photoIdx: number;
  onPhotoIdxChange: (idx: number) => void;
  metrics?: ProjectMetrics;
  isLiked: boolean;
  onToggleLike: (slug: string) => void;
  onClose: () => void;
}

export function ProjectModal({
  project,
  photoIdx,
  onPhotoIdxChange,
  metrics,
  isLiked,
  onToggleLike,
  onClose,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onPhotoIdxChange((photoIdx + 1) % project.gallery.length);
      }
      if (e.key === "ArrowLeft") {
        onPhotoIdxChange(
          (photoIdx - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, photoIdx, onPhotoIdxChange, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#010308]/90 backdrop-blur-xl p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-3xl border border-sky-400/30 shadow-[0_30px_100px_rgba(0,0,0,0.95)]"
          >
            {/* Top Modal Header */}
            <div className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-sky-400/15 bg-[#040b18]/92 px-5 py-4 backdrop-blur-xl">
              <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                <span className="rounded-lg bg-sky-500/18 border border-sky-400/35 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-300">
                  {project.code}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {project.category} · {project.year} · SRC: {project.source}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleLike(project.slug)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-semibold transition-all cursor-pointer",
                    isLiked
                      ? "border-sky-400/60 bg-sky-500/20 text-sky-200"
                      : "border-white/15 bg-white/[0.04] text-slate-200 hover:border-sky-400/45"
                  )}
                >
                  <Heart
                    className={cn(
                      "h-3.5 w-3.5",
                      isLiked ? "fill-sky-400 text-sky-400" : ""
                    )}
                  />
                  {metrics?.likes ?? project.initialLikes}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup pratinjau proyek"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/25 bg-blue-950/60 text-slate-200 hover:border-sky-400/60 hover:text-white cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Main Split Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Cinema Stage */}
              <div className="lg:col-span-7 bg-[#020610] p-4 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-sky-400/15">
                <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden rounded-2xl border border-sky-400/20 bg-[#030916]">
                  <Image
                    src={
                      project.gallery[photoIdx]?.src ?? project.coverImage
                    }
                    alt={
                      project.gallery[photoIdx]?.caption ?? project.title
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    quality={95}
                    className="object-contain bg-[#020610]"
                  />

                  {project.gallery.length > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          onPhotoIdxChange(
                            (photoIdx - 1 + project.gallery.length) %
                              project.gallery.length
                          )
                        }
                        aria-label="Foto sebelumnya"
                        className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/35 bg-[#02050c]/80 text-white backdrop-blur-md hover:bg-sky-500/30 cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onPhotoIdxChange(
                            (photoIdx + 1) % project.gallery.length
                          )
                        }
                        aria-label="Foto berikutnya"
                        className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/35 bg-[#02050c]/80 text-white backdrop-blur-md hover:bg-sky-500/30 cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  ) : null}

                  <div className="absolute top-3 right-3 rounded-lg bg-[#02050c]/80 border border-sky-400/25 px-2.5 py-1 font-mono text-[11px] text-sky-300 backdrop-blur-md">
                    {photoIdx + 1} / {project.gallery.length}
                  </div>
                </div>

                {/* Caption */}
                <div className="mt-3 rounded-xl border border-sky-400/12 bg-[#050e1f]/75 px-4 py-2.5 text-xs sm:text-sm text-sky-100/95">
                  {project.gallery[photoIdx]?.caption}
                </div>

                {/* Thumbnail Filmstrip */}
                {project.gallery.length > 1 ? (
                  <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                    {project.gallery.map((img, idx) => (
                      <button
                        key={`${img.src}-${idx}`}
                        type="button"
                        onClick={() => onPhotoIdxChange(idx)}
                        className={cn(
                          "relative h-14 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer",
                          idx === photoIdx
                            ? "border-sky-400 ring-2 ring-sky-400/35"
                            : "border-transparent opacity-55 hover:opacity-100"
                        )}
                      >
                        <Image
                          src={img.src}
                          alt={img.caption}
                          fill
                          sizes="64px"
                          quality={75}
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Right Case Study Details */}
              <div className="lg:col-span-5 p-5 sm:p-6 space-y-5">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
                    {project.client}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {project.subtitle}
                  </p>
                </div>

                {/* Meta Stats Grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-sky-400/12 bg-[#050e1f]/70 p-3">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Profesi / Peran
                    </span>
                    <span className="mt-1 block text-xs font-semibold text-white">
                      {project.role}
                    </span>
                  </div>
                  <div className="rounded-xl border border-sky-400/12 bg-[#050e1f]/70 p-3">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Gaya Visual
                    </span>
                    <span className="mt-1 block text-xs font-semibold text-sky-200">
                      {project.designStyle}
                    </span>
                  </div>
                </div>

                {/* Story */}
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    Cerita & Pendekatan Kreatif
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                    {project.story}
                  </p>
                </div>

                {/* Deliverables */}
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-2">
                    Output & Deliverables
                  </h4>
                  <ul className="space-y-1.5">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools & Palette */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-sky-400/12">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-2">
                      <Wrench className="h-3.5 w-3.5 text-sky-400" />
                      Software & Gear
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-sky-400/20 bg-blue-950/60 px-2 py-1 font-mono text-[10px] text-sky-100"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-400 mb-2">
                      <Palette className="h-3.5 w-3.5 text-sky-400" />
                      Color Tone
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.palette.map((hex) => (
                        <span
                          key={hex}
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-slate-200"
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-white/25"
                            style={{ backgroundColor: hex }}
                          />
                          {hex}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Telemetry + External Link */}
                <div className="pt-4 border-t border-sky-400/12 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Eye className="h-3.5 w-3.5 text-sky-400" />
                    {metrics?.views ?? project.initialViews} tayangan terekam
                  </div>

                  {project.externalUrl ? (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
                    >
                      {project.externalLabel ?? "Buka Referensi Asli"}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
