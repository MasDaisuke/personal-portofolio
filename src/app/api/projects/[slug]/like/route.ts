import { metric } from "@vercel/functions";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { getSupabaseServerClient } from "@/lib/supabase/server";

const VALID_SLUGS = new Set(PORTFOLIO_PROJECTS.map((p) => p.slug));

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const startedAt = performance.now();
  const { slug } = await context.params;

  if (!VALID_SLUGS.has(slug)) {
    metric("portfolio.like.toggled", 1, { outcome: "not_found" });
    return Response.json({ error: "Project not found" }, { status: 404 });
  }

  let delta = 1;
  try {
    const body = (await request.json()) as { delta?: number };
    delta = body?.delta === -1 ? -1 : 1;
  } catch {
    delta = 1;
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    const fallbackProject = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
    const likes = Math.max(0, (fallbackProject?.initialLikes ?? 0) + delta);
    metric("portfolio.like.toggled", 1, { outcome: "fallback" });
    metric("portfolio.like.duration_ms", performance.now() - startedAt);
    return Response.json({ slug, likes, persisted: false });
  }

  try {
    const { data, error } = await supabase.rpc("increment_project_likes", {
      p_slug: slug,
      p_delta: delta,
    });

    if (error) {
      metric("portfolio.like.toggled", 1, { outcome: "error" });
      return Response.json(
        { error: "Unable to update appreciation count" },
        { status: 500 }
      );
    }

    metric("portfolio.like.toggled", 1, { outcome: "success" });
    return Response.json({ slug, likes: Number(data ?? 0), persisted: true });
  } catch {
    metric("portfolio.like.toggled", 1, { outcome: "error" });
    return Response.json(
      { error: "Unexpected error updating appreciation" },
      { status: 500 }
    );
  } finally {
    metric("portfolio.like.duration_ms", performance.now() - startedAt);
  }
}
