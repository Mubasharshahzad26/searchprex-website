import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostClient from "@/app/blog/[slug]/PostClient";
import HalloweenOfferCard from "@/components/offers/HalloweenOfferCard";
import GbpCheckCard from "@/components/offers/GbpCheckCard";
import { localSeoNewsUpdates } from "@/components/news/LocalSeoNewsTimeline";
import { isHalloweenOfferLive } from "@/lib/halloween-offer";
import { db } from "@/lib/db";
import { staticNewsSpokes } from "@/lib/static-news-spokes";
import { getStaticNewsPillar, NEWS_TOPIC_GUIDES } from "@/lib/news-topic-guides";
import { getNewsFallbackEntry, newsFallbackPost, NEWS_FALLBACK_ARTICLES } from "@/lib/news-fallback";
import { stripBrand } from "@/lib/seo-title";
import { getStaticLocalSeoNewsContent } from "@/lib/static-local-seo-news";

// Spokes render on demand and were then cached until the next deploy, so CMS
// edits and unpublishes did not reach the live page. An hour bounds that.
export const revalidate = 3600;

import { localNewsArticles, localNewsLastUpdated } from "@/lib/local-news-freshness";

const SITE = "https://www.searchprex.com";

const LOCAL_SEO_NEWS_DESCRIPTION =
  "Local SEO news and Google Business Profile updates, with verified sources and practical advice for local businesses.";

// Helper to get post from DB
async function getPostData(rawSlug: string) {
  const slug = decodeURIComponent(rawSlug);

  // 1. Serve committed articles immediately, without a CMS database request.
  const fallback = staticNewsSpokes.find((p) => p.slug === slug);
  if (fallback) {
    return {
      ...fallback,
      heroImage:
        slug === "local-seo-updates"
          ? "/images/news/local-business-owner-storefront.webp"
          : fallback.heroImage,
      category: (fallback.category?.split("—").pop() ?? "SEO News").trim(),
      metaTitle: expandMonthToken(fallback.metaTitle || fallback.title, fallback.dateModified || new Date().toISOString()),
      ogTitle: expandMonthToken(fallback.ogTitle || fallback.metaTitle || fallback.title, fallback.dateModified || new Date().toISOString()),
      twitterTitle: expandMonthToken(fallback.twitterTitle || fallback.metaTitle || fallback.title, fallback.dateModified || new Date().toISOString()),
    };
  }

  // Repository-backed articles are the source of truth for archived posts.
  // Serve them before querying the CMS so valid static URLs remain available
  // during database quota failures and avoid an unnecessary connection delay.
  const archived = slug === "local-seo-updates" ? undefined : getNewsFallbackEntry(slug);
  if (archived) {
    const post = newsFallbackPost(archived);
    return { ...post, metaTitle: expandMonthToken(post.metaTitle, post.dateModified) };
  }

  // All eight topic guides have repository-backed content too.
  const staticPillar = getStaticNewsPillar(slug);
  if (staticPillar) {
    if (slug === "local-seo-updates") {
      const updated = localNewsLastUpdated();
      return {
        ...staticPillar,
        // "news" and "updates" are both searched. Held without a month since
        // November 2026 at the owner's request, so new log entries don't
        // change the title while the page's other changes are being measured.
        metaTitle: `Local SEO News & Updates ${new Date(updated).getUTCFullYear()}: Google Maps & GBP`,
        dateModified: updated,
        heroImage: "/images/news/local-business-owner-storefront.webp",
        // Empty so the table of contents comes from this article's real headings,
        // not the generic guide outline the links would not match.
        toc: [],
        content: getStaticLocalSeoNewsContent(),
      };
    }
    return staticPillar;
  }

  // Query the CMS only for newer articles that do not yet have a committed copy.
  try {
    const dbPromise = db.marketingBlog.findUnique({ where: { slug } });
    const dbPost = await Promise.race([
      dbPromise,
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 1000)),
    ]);
    if (
      dbPost &&
      dbPost.published &&
      (dbPost.schemaType === "NewsArticle" || (dbPost.category && dbPost.category.toLowerCase().includes("seo news")))
    ) {
      return {
        slug: dbPost.slug,
        category: (dbPost.category?.split("—").pop() ?? "SEO News").trim(),
        subcategory: "",
        title: dbPost.title,
        metaTitle: expandMonthToken(dbPost.metaTitle || dbPost.title, dbPost.updatedAt.toISOString()),
        metaDescription:
          dbPost.slug === "local-seo-updates"
            ? LOCAL_SEO_NEWS_DESCRIPTION
            : dbPost.metaDescription || dbPost.excerpt || "",
        excerpt:
          dbPost.slug === "local-seo-updates"
            ? LOCAL_SEO_NEWS_DESCRIPTION
            : dbPost.excerpt || dbPost.metaDescription || "",
        readTime: dbPost.readTime || "7-minute read",
        date: dbPost.publishedAt ? dbPost.publishedAt.toISOString().split("T")[0] : dbPost.createdAt.toISOString().split("T")[0],
        dateModified:
          dbPost.slug === "local-seo-updates"
            ? localNewsLastUpdated()
            : dbPost.updatedAt.toISOString(),
        author: dbPost.author === "SearchPrex News Desk"
          ? {
              name: "SearchPrex News Desk",
              role: "Editorial Desk · AI-assisted analysis",
              bio: "SearchPrex News Desk publishes AI-assisted summaries and analysis grounded in cited search-industry sources. Open the original source link on each article for the primary reporting.",
            }
          : {
              name: dbPost.author || "Mubashar Sharif",
              role: "Founder & SEO Strategist",
              bio: "Founder & SEO Strategist at SearchPrex, specializing in Google search volatility, technical architecture, and Generative Engine Optimization (GEO).",
              linkedIn: "https://www.linkedin.com/in/mubashar-sharif-senior-seo-analyst/",
            },
        featured: false,
        heroImage:
          dbPost.slug === "local-seo-updates"
            ? "/images/news/local-business-owner-storefront.webp"
            : dbPost.coverImage || "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=85&auto=format&fit=crop",
        tags: [],
        stat: null,
        toc: [],
        content: dbPost.content || "",
        
        // Advanced SEO Fields
        canonicalUrl: dbPost.canonicalUrl || "",
        schemaType: dbPost.schemaType || "NewsArticle",
        ogTitle: expandMonthToken(dbPost.ogTitle || "", dbPost.updatedAt.toISOString()),
        ogDescription: dbPost.ogDescription || "",
        twitterTitle: expandMonthToken(dbPost.twitterTitle || "", dbPost.updatedAt.toISOString()),
        twitterDescription: dbPost.twitterDescription || ""
      };
    }
  } catch (err) {
    console.error("Failed to fetch DB post for news spoke:", slug, err);
  }

  return null;
}

/**
 * Expands a `{month}` token in a stored metaTitle to the month the row was last
 * genuinely updated.
 *
 * These pages target dated queries ("local seo news today", "... updates
 * september 2026"), so a month in the SERP title earns clicks. Deriving it from
 * `updatedAt` rather than from today's date is the whole point: the title can
 * only ever advertise freshness the content actually has. Bump the row and the
 * month moves; leave the row alone and the title stops claiming this month.
 */
function expandMonthToken(value: string, isoDate: string): string {
  if (!value.includes("{month}")) return value;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return value.replace(/\s*\{month\}/g, "");
  const month = parsed.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return value.replace(/\{month\}/g, month);
}

/** Markdown -> plain text, for schema values that must not contain markup. */
function stripMarkdown(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Pulls question/answer pairs out of a "## Quick answers" section in the body.
 *
 * Parsed from the article markdown rather than stored as a separate field on
 * purpose: Google requires FAQPage content to be visible on the page it
 * describes, and a second source of truth is exactly how that requirement gets
 * broken six months later. One body, one set of answers.
 *
 * Worth being clear about what this is for. It is NOT for FAQ rich results —
 * Google removed those in 2026, as the technical-seo-news-2026 spoke documents.
 * The value here is machine-readable Q&A for AI Overviews and LLM answer
 * engines, which is a different and much less certain payoff.
 *
 * Returns [] on anything it does not recognise, so a future formatting change
 * drops the schema silently instead of emitting something malformed.
 */
function extractQuickAnswers(content: string): { question: string; answer: string }[] {
  const afterHeading = content.split(/^##[ \t]+Quick answers[ \t]*$/m)[1];
  if (!afterHeading) return [];

  // Stop at the next H2 so following sections are not swept in.
  const section = afterHeading.split(/^##[ \t]+/m)[0];
  const blocks = section.split(/^###[ \t]+/m).slice(1);

  const pairs: { question: string; answer: string }[] = [];
  for (const block of blocks) {
    const newline = block.indexOf("\n");
    if (newline === -1) continue;
    const question = stripMarkdown(block.slice(0, newline));
    // First paragraph only — the direct answer, not the nuance that follows.
    const answer = stripMarkdown(block.slice(newline).trim().split(/\n[ \t]*\n/)[0] ?? "");
    if (question && answer) pairs.push({ question, answer });
  }
  return pairs;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostData(slug);

  if (!post) {
    return { title: "News not found", robots: { index: false, follow: true } };
  }

  const url = `${SITE}/resources/news/${post.slug}`;
  const canonical = post.canonicalUrl || url;
  // Already expanded in getPostData -- nothing here carries a token.
  const ogTitle = post.ogTitle || post.metaTitle;
  const metaDescription = post.slug === "local-seo-updates" ? LOCAL_SEO_NEWS_DESCRIPTION : post.metaDescription;
  const ogDesc = post.slug === "local-seo-updates" ? LOCAL_SEO_NEWS_DESCRIPTION : post.ogDescription || metaDescription;
  const twTitle = post.twitterTitle || ogTitle;
  const twDesc = post.twitterDescription || ogDesc;
  const fullHeroImage = post.heroImage.startsWith("/") ? `${SITE}${post.heroImage}` : post.heroImage;
  const heroAlt = post.slug === "local-seo-updates"
    ? "Coffee shop owner holding an open sign inside her storefront"
    : post.title;

  return {
    title: { absolute: stripBrand(post.metaTitle) },
    description: metaDescription,
    keywords: post.tags,
    authors: [{ name: post.author.name }],
    alternates: {
      canonical,
      ...(post.slug === "local-seo-updates"
        ? { types: { "application/rss+xml": [{ url: "https://www.searchprex.com/feed.xml?category=Local", title: "SearchPrex Local SEO News" }] } }
        : {}),
    },
    openGraph: {
      title: ogTitle,
      description: ogDesc,
      url: canonical,
      siteName: "SearchPrex",
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      images: [{ url: fullHeroImage, width: post.slug === "local-seo-updates" ? 1600 : 1200, height: post.slug === "local-seo-updates" ? 900 : 630, alt: heroAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: twTitle,
      description: twDesc,
      images: [fullHeroImage],
    },
  };
}

/** Pre-renders all known news spokes at build time so they are instantly served from Edge CDN with zero 404s. */
export function generateStaticParams() {
  return [...new Set([
    ...staticNewsSpokes.map((p) => p.slug),
    ...NEWS_FALLBACK_ARTICLES.map((post) => post.slug),
    ...NEWS_TOPIC_GUIDES.map((guide) => guide.slug),
  ])].map((slug) => ({ slug }));
}

/**
 * Sibling spokes for the "Related articles" strip. The shared PostClient
 * otherwise falls back to `getRelated`, which only searches the file-based blog
 * posts -- so news spokes, whose categories are all "SEO News*", matched nothing
 * and the section never rendered. Cross-linking the spokes is the point of a
 * hub-and-spoke, so it is worth supplying them explicitly.
 */
async function getRelatedSpokes(currentSlug: string) {
  if (currentSlug === "local-seo-updates") {
    return [
      {
        slug: "google-december-2026-spam-update-local-seo",
        href: "/resources/news/google-december-2026-spam-update-local-seo",
        title: "Google December 2026 Spam Update Finished: What Local Sites Should Check",
        category: "Local",
        subcategory: "",
        readTime: "5-minute read",
        heroImage: "/images/audiences/technical-seo-indexing-crisis.webp",
      },
      {
        slug: "google-business-profile-booking-partner-controls",
        href: "/resources/news/google-business-profile-booking-partner-controls",
        title: "Google Gives Businesses More Control Over Booking Partners on Business Profiles",
        category: "Local",
        subcategory: "",
        readTime: "4-minute read",
        heroImage: "/images/news/local-business-owner-storefront.webp",
      },
      {
        slug: "google-business-profile-facebook-messenger-chat",
        href: "/resources/news/google-business-profile-facebook-messenger-chat",
        title: "Google Adds Facebook Messenger as a Google Business Profile Chat Option",
        category: "Local",
        subcategory: "",
        readTime: "4-minute read",
        heroImage: "/images/news/customer-using-phone-at-cafe.webp",
      },
      {
        slug: "google-business-profile-four-days-suggested-edits",
        href: "/resources/news/google-business-profile-four-days-suggested-edits",
        title: "Google Gives You Four Days to Reject a Suggested Edit",
        category: "Local",
        subcategory: "",
        readTime: "5-minute read",
        heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85&auto=format&fit=crop",
      },
      {
        slug: "google-maps-sign-in-to-read-reviews",
        href: "/resources/news/google-maps-sign-in-to-read-reviews",
        title: "Google Maps Now Asks Users to Sign In to Read All Reviews",
        category: "Local",
        subcategory: "",
        readTime: "4-minute read",
        heroImage: "https://images.unsplash.com/photo-1524850011238-e3d235c7d4c9?w=1400&q=85&auto=format&fit=crop",
      },
      {
        slug: "google-maps-ranking-drop",
        href: "/blog/google-maps-ranking-drop",
        title: "Why Did My Google Maps Ranking Drop? How to Check and Fix It",
        category: "Local SEO",
        subcategory: "",
        readTime: "11-minute read",
        heroImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=85&auto=format&fit=crop",
      },
      {
        slug: "get-more-calls-from-google-business-profile",
        href: "/blog/get-more-calls-from-google-business-profile",
        title: "How to Get More Calls From Your Google Business Profile",
        category: "Local SEO",
        subcategory: "",
        readTime: "10-minute read",
        heroImage: "https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?w=1400&q=85&auto=format&fit=crop",
      },
      {
        slug: "google-september-2026-spam-update",
        href: "/resources/news/google-september-2026-spam-update",
        title: "Google September 2026 Spam Update Concluded: 14-Day Rollout Triggers Manual Actions",
        category: "Algorithms",
        subcategory: "",
        readTime: "6-minute read",
        heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=85&auto=format&fit=crop",
      },
    ];
  }

  try {
    const dbPromise = db.marketingBlog.findMany({
      where: {
        published: true,
        slug: { not: currentSlug },
        OR: [
          { category: { contains: "SEO News", mode: "insensitive" } },
          { schemaType: "NewsArticle" },
        ],
      },
      orderBy: { publishedAt: "desc" },
      take: 4,
      select: { slug: true, title: true, category: true, coverImage: true, excerpt: true },
    });

    const siblings = await Promise.race([
      dbPromise,
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 800)),
    ]);

    if (siblings && siblings.length > 0) {
      return siblings.map((s) => ({
        slug: s.slug,
        title: s.title,
        category: (s.category?.split("—").pop() ?? "SEO News").trim(),
        subcategory: "",
        heroImage: s.coverImage || undefined,
      }));
    }
  } catch (err) {
    console.warn("Failed to load related news spokes from DB, falling back to static", err);
  }

  // Resilient fallback to static news spokes and fallback articles, prioritizing matching category
  const currentPost = staticNewsSpokes.find((s) => s.slug === currentSlug) || NEWS_FALLBACK_ARTICLES.find((s) => s.slug === currentSlug);
  const currentCat = currentPost ? (currentPost.category.split("—").pop() ?? "").trim().toLowerCase() : "";

  const allFallbackCandidates = [
    ...staticNewsSpokes.map((s) => ({
      slug: s.slug,
      title: s.title,
      category: (s.category?.split("—").pop() ?? "SEO News").trim(),
      heroImage: s.heroImage,
    })),
    ...NEWS_FALLBACK_ARTICLES.map((s) => ({
      slug: s.slug,
      title: s.title,
      category: (s.category?.split("—").pop() ?? "SEO News").trim(),
      heroImage: s.coverImage,
    })),
  ].filter((s) => s.slug !== currentSlug);

  const matched = allFallbackCandidates.filter((s) => currentCat && s.category.toLowerCase().includes(currentCat));
  const others = allFallbackCandidates.filter((s) => !currentCat || !s.category.toLowerCase().includes(currentCat));

  return [...matched, ...others].slice(0, 4).map(({ slug, title, category, heroImage }) => ({
    slug,
    title,
    category,
    subcategory: "",
    heroImage,
  }));
}

export default async function NewsSpokePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostData(slug);

  if (!post) notFound();

  const related = await getRelatedSpokes(post.slug);

  const url = `${SITE}/resources/news/${post.slug}`;
  const canonical = post.canonicalUrl || url;

  const fullHeroImage = post.heroImage.startsWith("/")
    ? `${SITE}${post.heroImage}`
    : post.heroImage;

      const videoNodes =
        post.slug === "tesla-flying-car-roadster-alef-ai-search-trend-seo-2026"
          ? [
              {
                "@type": "VideoObject",
                "@id": `${canonical}#video-tesla-demo`,
                name: "Tesla's 'FLYING CAR' Revealed! Musk's Roadster Flies, Drives Upside Down In Stunning Demo",
                description:
                  "Live demonstration footage from SpaceX's McGregor, Texas facility showing the next-generation Tesla Roadster utilizing cold-gas thrusters and suction ramp propulsion.",
                thumbnailUrl: [
                  "https://i.ytimg.com/vi/wACc9vJflrc/maxresdefault.jpg",
                  "https://i.ytimg.com/vi/wACc9vJflrc/hqdefault.jpg",
                ],
                uploadDate: "2026-10-16T12:00:00+00:00",
                duration: "PT4M15S",
                embedUrl: "https://www.youtube.com/embed/wACc9vJflrc",
                contentUrl: "https://www.youtube.com/watch?v=wACc9vJflrc",
                inLanguage: "en-US",
                isFamilyFriendly: true,
                regionsAllowed: "US",
                publisher: { "@id": `${SITE}/#organization` },
              },
              {
                "@type": "VideoObject",
                "@id": `${canonical}#video-tesla-breakdown`,
                name: "Elon Musk Just Changed Cars Forever — Tesla Roadster FLIES!",
                description:
                  "Industry breakdown of the October 2026 Tesla Roadster SpaceX package demonstration, synthetic AI video skepticism, and Alef Aeronautics' eVTOL flying car response.",
                thumbnailUrl: [
                  "https://i.ytimg.com/vi/GwffNnmuqfk/maxresdefault.jpg",
                  "https://i.ytimg.com/vi/GwffNnmuqfk/hqdefault.jpg",
                ],
                uploadDate: "2026-10-16T15:00:00+00:00",
                duration: "PT9M30S",
                embedUrl: "https://www.youtube.com/embed/GwffNnmuqfk",
                contentUrl: "https://www.youtube.com/watch?v=GwffNnmuqfk",
                inLanguage: "en-US",
                isFamilyFriendly: true,
                regionsAllowed: "US",
                publisher: { "@id": `${SITE}/#organization` },
              },
            ]
          : Array.from(
              post.content.matchAll(
                /<iframe[^>]*src=["']https:\/\/www\.youtube\.com\/embed\/([a-zA-Z0-9_-]{11})["'][^>]*>/gi
              )
            ).map((match, idx) => {
              const videoId = match[1];
              const titleMatch = match[0].match(/title=["']([^"']+)["']/i);
              return {
                "@type": "VideoObject",
                "@id": `${canonical}#video-${idx + 1}`,
                name: titleMatch?.[1] || `${post.title} — Reference Video ${idx + 1}`,
                description: post.excerpt || post.metaDescription || post.title,
                thumbnailUrl: [
                  `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
                  `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
                ],
                uploadDate: `${post.date}T12:00:00+00:00`,
                duration: "PT5M00S",
                embedUrl: `https://www.youtube.com/embed/${videoId}`,
                contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
                inLanguage: "en-US",
                isFamilyFriendly: true,
                publisher: { "@id": `${SITE}/#organization` },
              };
            });

      const articleNode = {
        "@type": post.schemaType || "NewsArticle",
        "@id": `${canonical}#article`,
        headline: post.title,
        description: post.excerpt,
        image: [
          fullHeroImage,
        ],
        datePublished: post.date,
        dateModified: post.dateModified,
        articleSection: post.category,
        inLanguage: "en-US",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },
        isPartOf: { "@id": `${SITE}/#website` },
        author: {
          "@id": `${SITE}/${post.author.name === "SearchPrex News Desk" ? "#organization" : "#founder"}`,
        },
        publisher: { "@id": `${SITE}/#organization` },
        ...(videoNodes.length > 0
          ? { video: videoNodes.map((v) => ({ "@id": v["@id"] })) }
          : {}),
        ...(post.slug === "local-seo-updates"
          ? {
              citation: [
                "https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X",
                "https://developers.google.com/my-business/content/reviews-api",
                "https://www.seroundtable.com/google-business-profiles-reviews-api-v1alpha-42790.html",
                "https://www.seroundtable.com/google-local-order-online-logo-links-42788.html",
                "https://www.seroundtable.com/google-maps-listings-30-days-42780.html",
                "https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp",
                "https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z",
                "https://searchengineland.com/google-december-2026-spam-update-done-rolling-out-504031",
                "https://support.google.com/business/thread/480040343/google-small-business-bulletin-%E2%9C%A8-2026-profile-updates-you-might-have-missed",
                "https://www.seroundtable.com/google-business-profiles-appeals-form-simplified-42593.html",
                "https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc",
                "https://www.seroundtable.com/google-business-profiles-adding-booking-links-42477.html",
                "https://www.searchenginejournal.com/google-gemini-business-profile-workspace-2/596120/",
                "https://www.seroundtable.com/google-maps-messaging-android-ios-42472.html",
                "https://support.google.com/business/answer/18888417?hl=en",
                "https://www.seroundtable.com/google-business-profiles-new-performance-reports-42367.html",
                "https://www.seroundtable.com/google-local-panel-layout-42356.html",
                "https://www.seroundtable.com/google-posts-higher-42319.html",
                "https://support.google.com/business/answer/3480441?hl=en",
                "https://support.google.com/business/answer/3039617?hl=en-en",
                "https://www.seroundtable.com/google-business-profiles-ai-powered-messaging-42419.html",
                "https://support.google.com/business/community-guide/476183887/how-to-activate-ai-powered-messaging-on-your-google-business-profile?hl=en",
                "https://status.search.google.com/incidents/XhUDXP7A67iHCD2kmbVu",
                "https://www.seroundtable.com/google-maps-account-reviews-42186.html",
                "https://www.seroundtable.com/google-business-profiles-4-days-42139.html",
                "https://www.seroundtable.com/google-local-knowledge-panel-ai-overview-42105.html",
              ],
            }
          : post.slug === "tesla-flying-car-roadster-alef-ai-search-trend-seo-2026"
          ? {
              citation: [
                "https://www.cnet.com/home/electric-vehicles/tesla-roadster-reveal-spacex-tech/",
                "https://electrek.co/2026/10/15/alefs-electric-flying-car-flies-over-tesla-roadster-video/",
                "https://gizmodo.com/alef-trolls-tesla-with-video-of-its-car-flying-over-a-roadster-2000826973",
                "https://www.youtube.com/watch?v=wACc9vJflrc",
                "https://www.youtube.com/watch?v=GwffNnmuqfk",
              ],
            }
          : {}),
      };

  const breadcrumbNode = {
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE}/resources` },
      { "@type": "ListItem", position: 3, name: "SEO News", item: `${SITE}/resources/news` },
      { "@type": "ListItem", position: 4, name: post.title, item: canonical },
    ],
  };

  // Only emitted when the body actually carries a Quick answers section, and
  // only with two or more pairs — a single-question FAQPage is noise.
  const quickAnswers = extractQuickAnswers(post.content);
  const faqNode =
    quickAnswers.length >= 2
      ? {
          "@type": "FAQPage",
          "@id": `${canonical}#faq`,
          mainEntity: quickAnswers.map((qa) => ({
            "@type": "Question",
            name: qa.question,
            acceptedAnswer: { "@type": "Answer", text: qa.answer },
          })),
        }
      : null;

  const pageGraph = {
    "@context": "https://schema.org",
    "@graph": [
      articleNode,
      breadcrumbNode,
      ...videoNodes,
      ...(faqNode ? [faqNode] : []),
    ],
  };

  const localNewsImages: Record<string, { image: string; imageAlt: string }> = {
    "google-business-profile-book-online-buttons-added-automatically": {
      image: "/images/news/customer-using-phone-at-cafe.webp",
      imageAlt: "Customer checking a smartphone while seated at an outdoor cafe",
    },
    "google-business-profile-fake-review-warnings-review-pauses-local-seo": {
      image: "/images/news/customer-using-phone-at-cafe.webp",
      imageAlt: "Customer checking a smartphone while seated at an outdoor cafe",
    },
    "google-business-profile-four-days-suggested-edits": {
      image: "/images/news/local-business-owner-storefront.webp",
      imageAlt: "Coffee shop owner welcoming customers inside her storefront",
    },
    "google-maps-sign-in-to-read-reviews": {
      image: "/images/news/google-maps-navigation-phone.webp",
      imageAlt: "Google Maps navigation shown on a phone mounted inside a car",
    },
  };
  // Every local article belongs in the hub's feed, not only those with a
  // dedicated photo; the rest share a generic local-search image.
  const localNewsPosts = slug === "local-seo-updates"
    ? localNewsArticles().map((item) => ({
        ...item,
        ...(localNewsImages[item.slug] ?? {
          image: "/images/local/google-business-profile-local-intent.webp",
          imageAlt: "A customer checking a local business listing on a phone outside a neighborhood storefront",
        }),
      }))
    : undefined;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageGraph) }}
      />
      <PostClient
        post={post}
        section={{ label: "SEO News", href: "/resources/news" }}
        related={related}
        localNewsPosts={localNewsPosts}
        promo={
          slug === "local-seo-updates" || post.category.toLowerCase().includes("local")
            ? isHalloweenOfferLive()
              ? <HalloweenOfferCard inline />
              : <GbpCheckCard source={slug === "local-seo-updates" ? "local-news:gbp-check" : `local-news:${slug}`} />
            : undefined
        }
      />
    </>
  );
}
