"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/portfolio";
import {
  FALLBACK_GUESTBOOK,
  getDefaultMetricsMap,
  type GuestbookNote,
  type ProjectMetrics,
} from "@/lib/portfolio-service";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DisciplinesSection } from "@/components/DisciplinesSection";
import { PortfolioArchive } from "@/components/PortfolioArchive";
import { MrtSpotlight } from "@/components/MrtSpotlight";
import { JourneySection } from "@/components/JourneySection";
import { ContactSection } from "@/components/ContactSection";
import { ProjectModal } from "@/components/ProjectModal";
import { Footer } from "@/components/Footer";

const LIKED_STORAGE_KEY = "rasendriyo_liked_projects_v1";

export function PortfolioShell() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | PortfolioCategory
  >("Semua");
  const [metrics, setMetrics] = useState<Record<string, ProjectMetrics>>(
    getDefaultMetricsMap
  );
  const [guestbook, setGuestbook] = useState<GuestbookNote[]>(FALLBACK_GUESTBOOK);
  const [dbConnected, setDbConnected] = useState(false);
  const [likedSlugs, setLikedSlugs] = useState<Set<string>>(() => new Set());

  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // Hydrate liked items from localStorage + sync live Supabase telemetry
  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const raw = window.localStorage.getItem(LIKED_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as string[];
          if (Array.isArray(parsed)) {
            setLikedSlugs(new Set(parsed));
          }
        }
      } catch {
        // ignore storage access issues
      }
    });

    fetch("/api/projects")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            metrics?: Record<string, ProjectMetrics>;
            guestbook?: GuestbookNote[];
            connected?: boolean;
          } | null
        ) => {
          if (cancelled || !data) return;
          if (data.metrics) setMetrics(data.metrics);
          if (data.guestbook) setGuestbook(data.guestbook);
          setDbConnected(Boolean(data.connected));
        }
      )
      .catch(() => {
        // stay on local defaults gracefully
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const totalAssets = useMemo(
    () =>
      PORTFOLIO_PROJECTS.reduce((acc, p) => acc + p.gallery.length, 0),
    []
  );

  const { totalViews, totalLikes } = useMemo(() => {
    let views = 0;
    let likes = 0;
    for (const stat of Object.values(metrics)) {
      views += stat.views;
      likes += stat.likes;
    }
    return { totalViews: views, totalLikes: likes };
  }, [metrics]);

  const handleToggleLike = useCallback(
    (slug: string) => {
      const alreadyLiked = likedSlugs.has(slug);
      const delta = alreadyLiked ? -1 : 1;

      setLikedSlugs((prev) => {
        const next = new Set(prev);
        if (alreadyLiked) next.delete(slug);
        else next.add(slug);
        try {
          window.localStorage.setItem(
            LIKED_STORAGE_KEY,
            JSON.stringify(Array.from(next))
          );
        } catch {
          // ignore
        }
        return next;
      });

      setMetrics((prev) => ({
        ...prev,
        [slug]: {
          views: prev[slug]?.views ?? 0,
          likes: Math.max(0, (prev[slug]?.likes ?? 0) + delta),
        },
      }));

      fetch(`/api/projects/${encodeURIComponent(slug)}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ delta }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { likes?: number; persisted?: boolean } | null) => {
          if (data?.persisted && typeof data.likes === "number") {
            setMetrics((prev) => ({
              ...prev,
              [slug]: {
                views: prev[slug]?.views ?? 0,
                likes: data.likes as number,
              },
            }));
          }
        })
        .catch(() => {
          // optimistic value stays intact
        });
    },
    [likedSlugs]
  );

  const handleOpenProject = useCallback(
    (project: PortfolioProject, startPhotoIndex = 0) => {
      setActivePhotoIdx(startPhotoIndex);
      setActiveProject(project);

      setMetrics((prev) => ({
        ...prev,
        [project.slug]: {
          views: (prev[project.slug]?.views ?? project.initialViews) + 1,
          likes: prev[project.slug]?.likes ?? project.initialLikes,
        },
      }));

      fetch(`/api/projects/${encodeURIComponent(project.slug)}/view`, {
        method: "POST",
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { views?: number; persisted?: boolean } | null) => {
          if (data?.persisted && typeof data.views === "number") {
            setMetrics((prev) => ({
              ...prev,
              [project.slug]: {
                views: data.views as number,
                likes: prev[project.slug]?.likes ?? project.initialLikes,
              },
            }));
          }
        })
        .catch(() => {
          // ignore
        });
    },
    []
  );

  const handleJumpToCategory = useCallback((category: PortfolioCategory) => {
    setSelectedCategory(category);
    const archiveEl = document.getElementById("archive");
    if (archiveEl) {
      archiveEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleOpenMrtProject = useCallback(
    (slug: string, startPhotoSrc?: string) => {
      const target =
        PORTFOLIO_PROJECTS.find((p) => p.slug === slug) ?? PORTFOLIO_PROJECTS[0];
      const idx = startPhotoSrc
        ? Math.max(
            0,
            target.gallery.findIndex((g) => g.src === startPhotoSrc)
          )
        : 0;
      handleOpenProject(target, idx);
    },
    [handleOpenProject]
  );

  const handleGuestbookAdded = useCallback((note: GuestbookNote) => {
    setGuestbook((prev) => [note, ...prev]);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      <AmbientBackdrop />
      <Navbar dbConnected={dbConnected} />

      <main className="flex-1">
        <HeroSection
          totalViews={totalViews}
          totalLikes={totalLikes}
          totalProjects={PORTFOLIO_PROJECTS.length}
          totalAssets={totalAssets}
          dbConnected={dbConnected}
        />

        <DisciplinesSection onSelectCategory={handleJumpToCategory} />

        <PortfolioArchive
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          metrics={metrics}
          likedSlugs={likedSlugs}
          onToggleLike={handleToggleLike}
          onOpenProject={(proj) => handleOpenProject(proj, 0)}
        />

        <MrtSpotlight onOpenMrtProject={handleOpenMrtProject} />

        <JourneySection />

        <ContactSection
          guestbook={guestbook}
          onGuestbookAdded={handleGuestbookAdded}
        />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        photoIdx={activePhotoIdx}
        onPhotoIdxChange={setActivePhotoIdx}
        metrics={activeProject ? metrics[activeProject.slug] : undefined}
        isLiked={activeProject ? likedSlugs.has(activeProject.slug) : false}
        onToggleLike={handleToggleLike}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
