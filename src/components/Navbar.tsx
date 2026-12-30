"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Aperture } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { id: "hero", label: "Overview" },
  { id: "disciplines", label: "Gaya & Profesi" },
  { id: "archive", label: "Arsip Karya" },
  { id: "mrt-spotlight", label: "MRT Jakarta" },
  { id: "journey", label: "Perjalanan" },
  { id: "contact", label: "Kolaborasi" },
];

export function Navbar({ dbConnected }: { dbConnected: boolean }) {
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      const scrollPos = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300",
          scrolled
            ? "glass-panel shadow-[0_12px_40px_-10px_rgba(2,5,12,0.95)]"
            : "bg-[#030814]/55 backdrop-blur-md border border-sky-400/10"
        )}
      >
        {/* Brand Identity */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/35 to-sky-400/15 border border-sky-400/35 text-sky-300 shadow-[0_0_20px_rgba(14,165,233,0.28)] transition-transform duration-300 group-hover:scale-105">
            <Aperture className="h-4.5 w-4.5 transition-transform duration-500 group-hover:rotate-90" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-[0.14em] text-white">
              RASENDRIYO
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-sky-400/90 uppercase">
              <span
                className={cn(
                  "inline-block h-1.5 w-1.5 rounded-full",
                  dbConnected
                    ? "bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                    : "bg-blue-400"
                )}
              />
              PORTFOLIO // 2026
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={cn(
                  "relative rounded-xl px-3.5 py-2 text-xs font-medium tracking-wide transition-all duration-200",
                  isActive
                    ? "bg-sky-500/15 text-sky-200 border border-sky-400/30 shadow-[inset_0_0_16px_rgba(56,189,248,0.14)]"
                    : "text-slate-300/80 hover:text-white hover:bg-white/[0.04] border border-transparent"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_0_24px_-4px_rgba(14,165,233,0.6)] transition-all hover:brightness-110 hover:shadow-[0_0_32px_-2px_rgba(56,189,248,0.75)]"
          >
            Hire / Collab
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-950/50 text-sky-200 hover:border-sky-400/50"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      {mobileOpen ? (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl glass-panel p-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                  activeId === link.id
                    ? "bg-sky-500/15 text-sky-200 border border-sky-400/30"
                    : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                )}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Mulai Kolaborasi
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
