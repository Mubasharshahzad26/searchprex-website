import { NextRequest } from "next/server";
import { renderOgCard } from "@/lib/og-card";

export const runtime = "edge";

const ALLOWED_CATEGORIES = new Set([
  "Technical",
  "AI Visibility",
  "Tools",
  "Ecommerce",
  "Law Firm",
  "Shopify",
  "WordPress",
  "USA",
]);

export function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const title = (params.get("title") || "Search news, explained").replace(/\s+/g, " ").trim().slice(0, 110);
  const rawCategory = params.get("category") || "Technical";
  const category = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : "Technical";
  const variant = params.get("variant") === "body" ? "body" : "cover";

  const image = renderOgCard({
    eyebrow: variant === "body" ? "SEARCHPREX ANALYSIS" : "SEO NEWS",
    kicker: category,
    title,
    titleFontSize: title.length > 72 ? 54 : 68,
    subtitle:
      variant === "body"
        ? "A visual summary of this source-linked search update."
        : "What changed, who it affects, and what site owners should check.",
    footer: ["Source-linked update", category],
  });
  image.headers.set("Cache-Control", "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000");
  return image;
}
