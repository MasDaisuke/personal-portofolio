import { metric } from "@vercel/functions";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { getSupabaseServerClient } from "@/lib/supabase/server";

const VALID_SLUGS = new Set(PORTFOLIO_PROJECTS.map((p) => p.slug));

export async function POST(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const startedAt = performance.now();
  const { slug } = await context.params;

  if (!VALID_SLUGS.has(slug)) {
    metric("portfolio.view.recorded", 1, { outcome: "not_found" });
    return Response.json({ error: "Project not found" }, { status: 404 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    const fallbackProject = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
    metric("portfolio.view.recorded", 1, { outcome: "fallback" });
    metric("portfolio.view.duration_ms", performance.now() - startedAt);
    return Response.json({
      slug,
      views: (fallbackProject?.initialViews ?? 0) + 1,
      persisted: false,
    });
  }

  try {
    const { data, error } = await supabase.rpc("increment_project_views", {
      p_slug: slug,
    });

    if (error) {
      metric("portfolio.view.recorded", 1, { outcome: "error" });
      return Response.json(
        { error: "Unable to record view" },
        { status: 500 }
      );
    }

    metric("portfolio.view.recorded", 1, { outcome: "success" });
    return Response.json({ slug, views: Number(data ?? 0), persisted: true });
  } catch {
    metric("portfolio.view.recorded", 1, { outcome: "error" });
    return Response.json(
      { error: "Unexpected error recording view" },
      { status: 500 }
    );
  } finally {
    metric("portfolio.view.duration_ms", performance.now() - startedAt);
  }
}
