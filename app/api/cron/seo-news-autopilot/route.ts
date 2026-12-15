import { NextRequest, NextResponse } from "next/server";
import { harvestLatestNews } from "@/lib/autopilot-news/harvester";
import { generateSEOArticle } from "@/lib/autopilot-news/generator";
import { selectEditorialCandidate } from "@/lib/autopilot-news/editorial";
import { checkArticleQuality } from "@/lib/autopilot-news/quality";
import { saveNewsArticle } from "@/lib/autopilot-news/publisher";
import {
  claimNewsCronLock,
  countNewsPublishedToday,
  readAutopilotSettings,
  recordAutopilotRun,
  releaseNewsCronLock,
} from "@/lib/autopilot-news/settings";

export const dynamic = "force-dynamic";
export const maxDuration = 180;

function authorize(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  if (req.headers.get("authorization") === `Bearer ${secret}`) return true;
  return req.nextUrl.searchParams.get("key") === secret;
}

export async function GET(req: NextRequest) {
  if (!authorize(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const settings = await readAutopilotSettings();
  if (!settings.enabled) {
    return NextResponse.json({
      ok: true,
      status: "disabled",
      message: "News Autopilot background cron is currently disabled in admin settings.",
    });
  }

  const lock = await claimNewsCronLock();
  if (!lock) return NextResponse.json({ ok: true, status: "already_running" });

  try {
    const publishedToday = await countNewsPublishedToday();
    if (publishedToday === null) {
      const message = "Could not verify today's published count; automation stopped safely.";
      await recordAutopilotRun({ status: "paused", message });
      return NextResponse.json({ ok: false, status: "count_unavailable", message }, { status: 503 });
    }
    if (publishedToday >= settings.dailyLimit) {
      const message = `Daily publishing cap reached (${publishedToday}/${settings.dailyLimit}).`;
      await recordAutopilotRun({ status: "daily_limit_reached", message });
      return NextResponse.json({ ok: true, status: "daily_limit_reached", publishedToday, dailyLimit: settings.dailyLimit });
    }

    const items = await harvestLatestNews();
    const skipped = {
      covered: items.filter((i) => i.alreadyCovered).length,
      similar: items.filter((i) => !i.alreadyCovered && i.similarCoverage).length,
      staleOrUndated: items.filter((i) => !i.alreadyCovered && !i.similarCoverage && i.isStale).length,
      lowRelevance: items.filter((i) => !i.alreadyCovered && !i.similarCoverage && !i.isStale && i.relevanceScore < 6).length,
    };
    const selection = await selectEditorialCandidate(items);
    if (!selection) {
      const message = "No fresh, sufficiently important story passed editorial triage.";
      await recordAutopilotRun({ status: "no_qualifying_story", message });
      return NextResponse.json({ ok: true, status: "no_candidates", message, skipped });
    }

    const article = await generateSEOArticle({ ...selection.candidate, defaultCategory: selection.category });
    const quality = checkArticleQuality(article);
    // Live publication requires every gate, a strong editorial score, and an
    // official source. Trade-publication analysis always waits in drafts.
    const publishLive = settings.autoPublish && selection.autoPublishEligible && quality.canPublish;
    const saveResult = await saveNewsArticle(article, { publishLive });

    if (!saveResult.success) {
      const message = saveResult.error || "Article could not be saved.";
      await recordAutopilotRun({ status: "save_failed", message, candidateTitle: selection.candidate.title, importanceScore: selection.importanceScore });
      return NextResponse.json({ ok: false, status: "save_failed", candidate: selection.candidate.title, error: message }, { status: 500 });
    }

    const status = publishLive
      ? "published"
      : settings.autoPublish && !selection.autoPublishEligible
        ? "draft_source_or_score_gate"
        : settings.autoPublish && !quality.canPublish
          ? "draft_quality_gate"
          : "draft";
    const message = publishLive
      ? `Published after official-source, editorial, and quality checks. ${selection.reason}`
      : `Saved as draft. ${selection.reason}`;
    await recordAutopilotRun({
      status,
      message,
      candidateTitle: selection.candidate.title,
      publishedUrl: publishLive ? saveResult.url : undefined,
      importanceScore: selection.importanceScore,
    });

    return NextResponse.json({
      ok: true,
      status,
      candidate: selection.candidate.title,
      source: selection.candidate.sourceName,
      importanceScore: selection.importanceScore,
      editorialReason: selection.reason,
      slug: saveResult.slug,
      liveUrl: publishLive ? saveResult.url : null,
      published: publishLive,
      failedChecks: quality.blocking.map((c) => ({ id: c.id, detail: c.detail })),
      publishedToday: publishedToday + (publishLive ? 1 : 0),
      skipped,
    });
  } catch (err: any) {
    console.error("[cron-seo-news] Processing error:", err);
    const message = err?.message || "News processing failed.";
    await recordAutopilotRun({ status: "error", message }).catch(() => undefined);
    return NextResponse.json({ ok: false, status: "error", error: message }, { status: 500 });
  } finally {
    await releaseNewsCronLock(lock);
  }
}
