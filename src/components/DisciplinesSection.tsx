"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Cpu } from "lucide-react";
import { DISCIPLINES, type PortfolioCategory } from "@/data/portfolio";

interface DisciplinesSectionProps {
  onSelectCategory: (category: PortfolioCategory) => void;
}

export function DisciplinesSection({
  onSelectCategory,
}: DisciplinesSectionProps) {
  return (
    <section id="disciplines" className="relative scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              <Cpu className="h-3.5 w-3.5" />
              01 // Gaya Desain, Profesi & Output
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white">
              Spektrum Keahlian &{" "}
              <span className="text-gradient-blue">Identitas Visual</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300/85 leading-relaxed">
              Setiap profesi dan proyek menuntut pendekatan visual yang berbeda —
              dari ketajaman biru korporat MRT Jakarta hingga dramatisasi cahaya
              konser dan sistem tipografi poster. Klik kartu mana pun untuk
              langsung menyaring karyanya.
            </p>
          </div>
          <div className="font-mono text-xs text-slate-400 border-l-2 border-sky-500/50 pl-4">
            <span className="block text-sky-300 font-semibold">
              6 DISIPLIN UTAMA
            </span>
            Photography · Videography · Editing · Graphic Design · Production
          </div>
        </div>

        {/* 6 Interactive Discipline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {DISCIPLINES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Visual Style Banner Preview */}
              <div className="relative h-44 w-full overflow-hidden border-b border-sky-400/15 bg-[#040c1a]">
                <Image
                  src={item.sampleImage}
                  alt={item.profession}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  quality={85}
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040b18] via-[#040b18]/40 to-transparent" />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-lg bg-[#02050c]/85 border border-sky-400/30 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-300 backdrop-blur-md">
                    {item.index}
                  </span>
                  <span className="rounded-lg bg-blue-950/80 border border-sky-400/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-200 backdrop-blur-md">
                    {item.targetCategory}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">
                    STYLE // {item.designStyle}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-white group-hover:text-sky-200 transition-colors">
                  {item.profession}
                </h3>
                <p className="mt-1 text-xs font-medium text-sky-400/90">
                  {item.tagline}
                </p>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300/80">
                  {item.description}
                </p>

                {/* Outputs Checklist */}
                <div className="mt-4 pt-4 border-t border-sky-400/10 space-y-1.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-2">
                    Output & Deliverables
                  </div>
                  {item.outputs.map((out) => (
                    <div
                      key={out}
                      className="flex items-start gap-2 text-xs text-slate-200/90"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Action */}
                <div className="mt-5 pt-4 border-t border-sky-400/10 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tools.slice(0, 2).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-blue-950/70 border border-sky-400/15 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.targetCategory)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-sky-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    Lihat Karya
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
