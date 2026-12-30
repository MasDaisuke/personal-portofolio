import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export interface ProjectMetrics {
  views: number;
  likes: number;
}

export interface GuestbookNote {
  id: string;
  author_name: string;
  author_role: string | null;
  note: string;
  created_at: string;
}

export const FALLBACK_GUESTBOOK: GuestbookNote[] = [
  {
    id: "seed-1",
    author_name: "Corporate Comm Team",
    author_role: "PT. MRT Jakarta (Perseroda)",
    note: "Visual dokumentasi signage, kunjungan CP 201 Monas, dan eksekusi foto media sosial tampil konsisten dengan identitas biru MRT Jakarta.",
    created_at: "2026-10-15T09:00:00.000Z",
  },
  {
    id: "seed-2",
    author_name: "Divisi Kominfo HMIF",
    author_role: "Universitas Internasional Semen Indonesia",
    note: "Produksi podcast IF-CAST dan desain poster kegiatan tampil rapi, tepat waktu, dan berstandar kreatif tinggi.",
    created_at: "2026-09-20T14:30:00.000Z",
  },
];

export function getDefaultMetricsMap(): Record<string, ProjectMetrics> {
  const map: Record<string, ProjectMetrics> = {};
  for (const project of PORTFOLIO_PROJECTS) {
    map[project.slug] = {
      views: project.initialViews,
      likes: project.initialLikes,
    };
  }
  return map;
}

export async function fetchLivePortfolioStats(): Promise<{
  metrics: Record<string, ProjectMetrics>;
  guestbook: GuestbookNote[];
  connected: boolean;
}> {
  const metrics = getDefaultMetricsMap();
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return {
      metrics,
      guestbook: FALLBACK_GUESTBOOK,
      connected: false,
    };
  }

  try {
    const [projectsRes, guestbookRes] = await Promise.all([
      supabase
        .from("portfolio_projects")
        .select("slug, views_count, likes_count"),
      supabase
        .from("guestbook_notes")
        .select("id, author_name, author_role, note, created_at")
        .eq("approved", true)
        .order("created_at", { ascending: false })
        .limit(8),
    ]);

    if (!projectsRes.error && projectsRes.data) {
      for (const row of projectsRes.data) {
        if (row.slug && metrics[row.slug]) {
          metrics[row.slug] = {
            views: Number(row.views_count ?? metrics[row.slug].views),
            likes: Number(row.likes_count ?? metrics[row.slug].likes),
          };
        }
      }
    }

    const guestbook =
      !guestbookRes.error && guestbookRes.data && guestbookRes.data.length > 0
        ? (guestbookRes.data as GuestbookNote[])
        : FALLBACK_GUESTBOOK;

    return {
      metrics,
      guestbook,
      connected: !projectsRes.error,
    };
  } catch {
    return {
      metrics,
      guestbook: FALLBACK_GUESTBOOK,
      connected: false,
    };
  }
}
