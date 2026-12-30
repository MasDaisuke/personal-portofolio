"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Users,
  GraduationCap,
  Award,
  Sparkles,
  Globe,
  Terminal,
} from "lucide-react";
import {
  TIMELINE_ITEMS,
  SOFTWARE_SKILLS,
  CREATIVE_SKILLS,
  PERSONAL_SKILLS,
  PROFILE,
  type TimelineItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const GROUPS: {
  key: TimelineItem["group"];
  label: string;
  icon: typeof Briefcase;
}[] = [
  { key: "Experience", label: "Pengalaman", icon: Briefcase },
  { key: "Organization", label: "Organisasi", icon: Users },
  { key: "Education", label: "Pendidikan", icon: GraduationCap },
  { key: "Volunteer & Awards", label: "Volunteer & Prestasi", icon: Award },
];

export function JourneySection() {
  const [activeGroup, setActiveGroup] =
    useState<TimelineItem["group"]>("Experience");

  const items = TIMELINE_ITEMS.filter((item) => item.group === activeGroup);

  return (
    <section id="journey" className="relative scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            <Terminal className="h-3.5 w-3.5" />
            03 // Rekam Jejak & Arsenal Keahlian
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white">
            Perjalanan Karier &{" "}
            <span className="text-gradient-blue">Software Stack</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300/85 leading-relaxed">
            Kombinasi pengalaman lapangan di BUMN transportasi (PT. MRT Jakarta
            & PT. KAI), kepemimpinan komunitas Sahabat Kereta, HMIF UISI, hingga
            penguasaan software kreatif industri.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Tabbed Timeline */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap gap-2">
              {GROUPS.map(({ key, label, icon: Icon }) => {
                const active = activeGroup === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveGroup(key)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer",
                      active
                        ? "border-sky-400/55 bg-gradient-to-r from-blue-600/35 to-sky-500/20 text-white shadow-[0_0_24px_-6px_rgba(14,165,233,0.5)]"
                        : "border-sky-400/15 bg-[#050d1d]/80 text-slate-300/80 hover:border-sky-400/35 hover:text-white"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 text-sky-400" />
                    {label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="relative space-y-4 pl-5 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-sky-400 before:via-blue-600/60 before:to-transparent"
              >
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="relative glass-panel glass-panel-hover rounded-2xl p-5"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-6 h-3.5 w-3.5 rounded-full border-2 border-sky-300 bg-[#02050c] shadow-[0_0_12px_#38bdf8]"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-sky-400">
                        {item.period}
                      </span>
                      <div className="flex items-center gap-2">
                        {item.badge ? (
                          <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-sky-200">
                            {item.badge}
                          </span>
                        ) : null}
                        {item.location ? (
                          <span className="font-mono text-[10px] text-slate-400">
                            {item.location}
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-white">
                      {item.organization}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-sky-200/90">
                      {item.role}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="text-xs sm:text-sm text-slate-300/85 leading-relaxed flex items-start gap-2"
                        >
                          <span className="mt-2 h-1 w-1 rounded-full bg-sky-400 shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Software Arsenal & Creative/Personal Skills */}
          <div className="lg:col-span-5 space-y-5">
            {/* Software Proficiency HUD */}
            <div className="glass-panel rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400">
                    SOFTWARE ARSENAL
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    Perangkat Kreatif Utama
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {SOFTWARE_SKILLS.length} Tools
                </span>
              </div>

              <div className="space-y-4">
                {SOFTWARE_SKILLS.map((sw, idx) => (
                  <div key={sw.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-blue-950/80 font-mono text-[11px] font-bold text-sky-300">
                          {sw.shortCode}
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-white">
                            {sw.name}
                          </div>
                          <div className="font-mono text-[10px] text-slate-400">
                            {sw.category}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-sky-300">
                        {sw.proficiency}%
                      </span>
                    </div>

                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-blue-950/80">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${sw.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: idx * 0.06 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Creative & Personal Skills */}
            <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
              <div>
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400 mb-3">
                  <Sparkles className="h-3.5 w-3.5" />
                  Creative Capabilities
                </div>
                <div className="flex flex-wrap gap-2">
                  {CREATIVE_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-sky-400/12">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Personal & Leadership Traits
                </div>
                <div className="flex flex-wrap gap-2">
                  {PERSONAL_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="pt-4 border-t border-sky-400/12">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400 mb-3">
                  <Globe className="h-3.5 w-3.5" />
                  Languages
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {PROFILE.metrics.languages.map((lang) => (
                    <div
                      key={lang.code}
                      className="rounded-xl border border-sky-400/15 bg-[#040c1b]/80 p-2.5 text-center"
                    >
                      <div className="font-display text-sm font-bold text-sky-300">
                        {lang.code}
                      </div>
                      <div className="mt-0.5 text-[10px] text-slate-300 truncate">
                        {lang.name.split(" ")[0]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
