"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  LayoutGrid,
  List,
  Heart,
  Eye,
  Images,
  ArrowUpRight,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  ALL_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/portfolio";
import type { ProjectMetrics } from "@/lib/portfolio-service";
import { cn, formatCompactNumber } from "@/lib/utils";

interface PortfolioArchiveProps {
  selectedCategory: "Semua" | PortfolioCategory;
  onSelectCategory: (category: "Semua" | PortfolioCategory) => void;
  metrics: Record<string, ProjectMetrics>;
  likedSlugs: Set<string>;
  onToggleLike: (slug: string) => void;
  onOpenProject: (project: PortfolioProject) => void;
}

export function PortfolioArchive({
  selectedCategory,
  onSelectCategory,
  metrics,
  likedSlugs,
  onToggleLike,
  onOpenProject,
}: PortfolioArchiveProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Semua: PORTFOLIO_PROJECTS.length };
    for (const p of PORTFOLIO_PROJECTS) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PORTFOLIO_PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === "Semua" || project.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        project.designStyle.toLowerCase().includes(q) ||
        project.tools.some((t) => t.toLowerCase().includes(q)) ||
        project.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="archive" className="relative scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              <Sparkles className="h-3.5 w-3.5" />
              02 // Arsip Lengkap Karya & Output
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white">
              Karya Terkurasi{" "}
              <span className="text-gradient-blue">Seluruh Medium</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300/85 leading-relaxed">
              Seluruh hasil karya asli dari Figma, Adobe Behance, Instagram{" "}
              <span className="text-sky-300 font-mono text-xs">@rasendriyori</span>,
              dan arsip Google Drive File Foto. Klik proyek mana pun untuk
              membuka Cinema Lightbox & detail deliverables.
            </p>
          </div>

          {/* Search + View Toggle */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari karya, klien, gaya..."
                aria-label="Cari karya portofolio"
                className="w-full rounded-xl border border-sky-400/20 bg-[#050e1f]/90 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            <div className="inline-flex rounded-xl border border-sky-400/20 bg-[#050e1f]/90 p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Tampilan Grid"
                className={cn(
                  "rounded-lg p-2 transition-colors cursor-pointer",
                  viewMode === "grid"
                    ? "bg-sky-500/20 text-sky-200"
                    : "text-slate-400 hover:text-white"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="Tampilan Daftar"
                className={cn(
                  "rounded-lg p-2 transition-colors cursor-pointer",
                  viewMode === "list"
                    ? "bg-sky-500/20 text-sky-200"
                    : "text-slate-400 hover:text-white"
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Dock */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-sky-400 shrink-0 mr-1" />
          {ALL_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={cn(
                  "relative shrink-0 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer border",
                  active
                    ? "text-white border-sky-400/50"
                    : "border-sky-400/12 bg-[#040c1a]/75 text-slate-300/80 hover:border-sky-400/35 hover:text-white"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="activeArchivePill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-600/85 to-sky-500/75 shadow-[0_0_24px_-4px_rgba(14,165,233,0.65)]"
                  />
                ) : null}
                <span className="relative z-10 flex items-center gap-1.5">
                  {category}
                  <span
                    className={cn(
                      "rounded-md px-1.5 py-0.5 font-mono text-[10px]",
                      active
                        ? "bg-white/20 text-white"
                        : "bg-sky-950/80 text-sky-400"
                    )}
                  >
                    {categoryCounts[category] ?? 0}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="glass-panel rounded-2xl p-12 text-center">
            <p className="font-display text-lg font-semibold text-white">
              Tidak ditemukan karya untuk pencarian tersebut.
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Coba kata kunci lain atau kembalikan filter ke &ldquo;Semua&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                onSelectCategory("Semua");
              }}
              className="mt-4 rounded-xl bg-sky-500/20 border border-sky-400/40 px-4 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-500/30 cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className={cn(
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-4"
            )}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const stat = metrics[project.slug] ?? {
                  views: project.initialViews,
                  likes: project.initialLikes,
                };
                const isLiked = likedSlugs.has(project.slug);

                if (viewMode === "list") {
                  return (
                    <motion.article
                      layout
                      key={project.slug}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      className="group glass-panel glass-panel-hover rounded-2xl p-4 flex flex-col sm:flex-row items-stretch gap-5"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="relative w-full sm:w-60 h-44 shrink-0 overflow-hidden rounded-xl border border-sky-400/15 bg-[#040c1a] cursor-pointer"
                      >
                        <Image
                          src={project.coverImage}
                          alt={project.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 240px"
                          quality={85}
                          className="object-cover transition-transform duration-700 group-hover:scale-106"
                        />
                        <span className="absolute top-2.5 left-2.5 rounded-md bg-[#02050c]/80 border border-sky-400/30 px-2 py-0.5 font-mono text-[10px] text-sky-300 backdrop-blur-md">
                          {project.code}
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                            <span className="rounded-md bg-sky-500/15 border border-sky-400/30 px-2 py-0.5 text-sky-300">
                              {project.category}
                            </span>
                            <span className="text-slate-400">{project.year}</span>
                            <span className="text-slate-500">·</span>
                            <span className="text-slate-400">{project.source}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenProject(project)}
                            className="mt-2 block text-left font-display text-xl font-bold text-white group-hover:text-sky-200 transition-colors cursor-pointer"
                          >
                            {project.title}
                          </button>
                          <p className="mt-1 text-xs font-mono text-sky-400/90">
                            {project.client} — {project.designStyle}
                          </p>
                          <p className="mt-2 text-sm text-slate-300/85 line-clamp-2">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-sky-400/10 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Images className="h-3.5 w-3.5 text-sky-400" />
                              {project.gallery.length} frames
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Eye className="h-3.5 w-3.5 text-slate-400" />
                              {formatCompactNumber(stat.views)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onToggleLike(project.slug)}
                              aria-label={`Apresiasi ${project.title}`}
                              className={cn(
                                "inline-flex items-center gap-1 rounded-lg px-2 py-1 border transition-all cursor-pointer",
                                isLiked
                                  ? "border-sky-400/55 bg-sky-500/20 text-sky-200"
                                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-sky-400/40"
                              )}
                            >
                              <Heart
                                className={cn(
                                  "h-3.5 w-3.5",
                                  isLiked ? "fill-sky-400 text-sky-400" : ""
                                )}
                              />
                              {stat.likes}
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500/15 border border-sky-400/35 px-3.5 py-2 font-mono text-xs font-semibold text-sky-200 hover:bg-sky-500/25 cursor-pointer"
                          >
                            Inspect Karya
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                }

                return (
                  <motion.article
                    layout
                    key={project.slug}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                    className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
                  >
                    {/* Cover Thumbnail */}
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="relative aspect-[16/11] w-full overflow-hidden bg-[#040c1a] text-left cursor-pointer"
                    >
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        quality={85}
                        className="object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030814] via-[#030814]/25 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-[#02050c]/85 border border-sky-400/30 px-2.5 py-1 font-mono text-[10px] font-semibold text-sky-300 backdrop-blur-md">
                          {project.code} · {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#02050c]/80 border border-white/10 px-2 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md">
                          <Images className="h-3 w-3 text-sky-400" />
                          {project.gallery.length}
                        </span>
                      </div>

                      {/* Bottom Source + Year */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <span className="rounded-md bg-blue-950/85 border border-sky-400/20 px-2 py-0.5 font-mono text-[10px] text-sky-200 backdrop-blur-md">
                          SRC: {project.source}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-slate-200">
                          {project.year}
                        </span>
                      </div>
                    </button>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-400/90 truncate">
                        {project.client}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="mt-1.5 text-left font-display text-lg font-bold leading-snug text-white group-hover:text-sky-200 transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300/80 line-clamp-2">
                        {project.summary}
                      </p>

                      {/* Color Swatch Strip */}
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          {project.palette.map((color) => (
                            <span
                              key={color}
                              title={color}
                              className="h-3 w-3 rounded-full border border-white/25"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                          <span className="ml-1.5 font-mono text-[10px] text-slate-400 truncate max-w-[145px]">
                            {project.designStyle}
                          </span>
                        </div>
                      </div>

                      {/* Footer Telemetry & Open Button */}
                      <div className="mt-auto pt-4 mt-4 border-t border-sky-400/10 flex items-center justify-between">
                        <div className="flex items-center gap-2.5 font-mono text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3.5 w-3.5 text-slate-500" />
                            {formatCompactNumber(stat.views)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleLike(project.slug)}
                            aria-label={`Apresiasi ${project.title}`}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-lg px-2 py-1 border transition-all cursor-pointer",
                              isLiked
                                ? "border-sky-400/55 bg-sky-500/20 text-sky-200"
                                : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-sky-400/40 hover:text-sky-200"
                            )}
                          >
                            <Heart
                              className={cn(
                                "h-3.5 w-3.5 transition-transform",
                                isLiked
                                  ? "fill-sky-400 text-sky-400 scale-110"
                                  : ""
                              )}
                            />
                            {stat.likes}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-sky-300 hover:text-white transition-colors cursor-pointer"
                        >
                          Detail
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
