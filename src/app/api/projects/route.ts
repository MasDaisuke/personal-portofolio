import { metric } from "@vercel/functions";
import { fetchLivePortfolioStats } from "@/lib/portfolio-service";

export async function GET() {
  const startedAt = performance.now();

  try {
    const data = await fetchLivePortfolioStats();
    metric("portfolio.stats.fetched", 1, {
      outcome: "success",
      source: data.connected ? "supabase" : "fallback",
    });
    return Response.json(data, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    metric("portfolio.stats.fetched", 1, { outcome: "error" });
    return Response.json(
      { error: "Failed to load portfolio telemetry" },
      { status: 500 }
    );
  } finally {
    metric("portfolio.stats.duration_ms", performance.now() - startedAt);
  }
}
