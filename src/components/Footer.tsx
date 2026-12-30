import { Aperture, ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative border-t border-sky-400/15 bg-[#02050c]/95 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600/20 border border-sky-400/30 text-sky-300">
            <Aperture className="h-4.5 w-4.5" />
          </span>
          <div>
            <div className="font-display text-sm font-bold tracking-wider text-white">
              {PROFILE.fullName.toUpperCase()}
            </div>
            <div className="font-mono text-[11px] text-slate-400">
              Visual Direction · Photography · Videography · Graphic Design · 2026
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-slate-400">
          <a
            href={PROFILE.contacts.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-300 transition-colors"
          >
            Instagram
          </a>
          <a
            href={PROFILE.contacts.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-300 transition-colors"
          >
            Behance
          </a>
          <a
            href={PROFILE.contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-300 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#hero"
            className="inline-flex items-center gap-1 rounded-lg border border-sky-400/25 bg-blue-950/60 px-3 py-1.5 text-sky-200 hover:border-sky-400/60"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
