"use client";

import { useEffect, useRef } from "react";

export function AmbientBackdrop() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          el.style.background = `radial-gradient(640px circle at ${targetX}px ${targetY}px, rgba(14, 165, 233, 0.13), rgba(29, 78, 216, 0.05) 45%, transparent 75%)`;
          rafId = 0;
        });
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle precision architectural optical grid */}
      <div className="absolute inset-0 bg-optical-grid opacity-55 [mask-image:radial-gradient(ellipse_90%_75%_at_50%_15%,#000_45%,transparent_100%)]" />

      {/* Top cosmic cobalt beam */}
      <div className="absolute -top-48 left-1/2 h-[540px] w-[1100px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-600/22 via-sky-500/12 to-transparent blur-3xl animate-pulse-glow" />

      {/* Right deep royal blue volumetric glow */}
      <div className="absolute top-[28%] -right-48 h-[520px] w-[520px] rounded-full bg-blue-700/15 blur-[130px]" />

      {/* Bottom left obsidian-cyan horizon aura */}
      <div className="absolute bottom-[-120px] -left-40 h-[480px] w-[580px] rounded-full bg-sky-600/12 blur-[130px]" />

      {/* Pointer-tracking ambient spotlight */}
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(640px circle at 50% 20%, rgba(14, 165, 233, 0.11), rgba(29, 78, 216, 0.04) 45%, transparent 75%)",
        }}
      />
    </div>
  );
}
