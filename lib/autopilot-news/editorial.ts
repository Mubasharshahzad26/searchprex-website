import { generateWithPool } from "@/lib/gemini-pool";
import type { EnrichedNewsItem } from "./harvester";
import { SEO_NEWS_CATEGORIES, type SeoNewsCategory } from "./config";
import { cleanText } from "./sources";

export interface EditorialSelection {
  candidate: EnrichedNewsItem;
  importanceScore: number;
  category: SeoNewsCategory;
  reason: string;
  autoPublishEligible: boolean;
}

const AUTO_PUBLISH_SCORE = 85;
const MINIMUM_STORY_SCORE = 75;

/**
 * Uses Gemini for editorial value and topic classification after deterministic
 * freshness, duplicate, source, and SEO relevance filters have narrowed the
 * feed. Model failure returns no selection: the cron must fail closed.
 */
export async function selectEditorialCandidate(
  items: EnrichedNewsItem[]
): Promise<EditorialSelection | null> {
  const shortlist = items
    .filter((item) => !item.alreadyCovered && !item.similarCoverage && !item.isStale && item.relevanceScore >= 6)
    .slice(0, 5);
  if (!shortlist.length) return null;

  const candidates = shortlist.map((item, index) => ({
    index,
    title: item.title,
    source: item.sourceName,
    sourceAuthority: item.sourceAuthority,
    publishedHoursAgo: item.ageHours,
    summary: cleanText(item.contentHtml || item.summary || "").slice(0, 900),
  }));

  const prompt = `You are the assigning editor for SearchPrex, a technical SEO news desk serving SEO practitioners, local businesses, law firms, ecommerce teams, and site owners.

Select at most one story for a concise, useful analysis. Ignore routine opinion, promotions, event announcements, low-impact product marketing, duplicates, and claims that the source does not substantiate. Prioritize confirmed search-system changes, official platform documentation, material Search Console or Business Profile changes, and updates with clear consequences for website owners. Do not treat a story as a Google announcement unless the source says Google announced it.

Score importance from 0–100 based on practical audience impact, novelty, source evidence, and time sensitivity. Use 85+ only for a high-impact, well-supported story. A trade-publication report without a linked official source must not be auto-publish eligible even if it is useful. If none merits coverage, return selectedIndex -1 and score 0.

Choose exactly one category from: ${SEO_NEWS_CATEGORIES.join(" | ")}

Candidate feed:
${JSON.stringify(candidates)}

Return JSON only: {"selectedIndex": number, "importanceScore": number, "category": string, "reason": string}. Keep reason to one sentence. The index must match a candidate index above.`;

  const raw = await generateWithPool(prompt, {
    model: "gemini-flash-lite-latest",
    temperature: 0.1,
    maxOutputTokens: 500,
    json: true,
  });

  const parsed = JSON.parse(raw) as {
    selectedIndex?: unknown;
    importanceScore?: unknown;
    category?: unknown;
    reason?: unknown;
  };
  const selectedIndex = Number(parsed.selectedIndex);
  const importanceScore = Math.max(0, Math.min(100, Math.round(Number(parsed.importanceScore) || 0)));
  if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= shortlist.length) return null;
  if (importanceScore < MINIMUM_STORY_SCORE) return null;

  const category = SEO_NEWS_CATEGORIES.includes(parsed.category as SeoNewsCategory)
    ? (parsed.category as SeoNewsCategory)
    : null;
  if (!category) return null;

  const candidate = shortlist[selectedIndex];
  const reason = typeof parsed.reason === "string" ? parsed.reason.trim().slice(0, 240) : "Selected for timely SEO impact.";
  const autoPublishEligible = candidate.sourceAuthority === "official" && importanceScore >= AUTO_PUBLISH_SCORE;

  return { candidate, importanceScore, category, reason, autoPublishEligible };
}
