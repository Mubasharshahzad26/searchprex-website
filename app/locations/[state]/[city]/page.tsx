// app/locations/[state]/[city]/page.tsx
//
// Law firm SEO landing page for a city. Server Component throughout — no client
// JS is needed, and these pages are the ones that most need to be fast and
// fully crawlable.
//
// Structure is deliberate. Headings are phrased as questions people actually
// type, and each is answered in its first sentence, because that is what an AI
// Overview can lift. Bullet lists carry the scannable substance. The
// jurisdiction-specific section (Michigan no-fault, Louisiana prescription,
// California equity compensation) is what keeps twelve pages from being one
// page with the city name swapped out.
//
// Kansas is untouched: /locations/kansas/[city] is a static segment and wins
// route precedence, so its existing URLs and its ranking Wichita page are
// unaffected.

import type { Metadata } from "next";
import CityGbpChecklistStrip from "@/components/location-wireframe/CityGbpChecklistStrip";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Scale, Landmark, Users, CheckCircle2, ShieldCheck } from "lucide-react";
import ServiceProofStrip from "@/components/ServiceProofStrip";
import { LocalProblemSpotlight, LocalSolutionSpotlight } from "@/components/LocalCitySpotlight";
import LocalCityMapSection from "@/components/LocalCityMapSection";
import LocalJurisdictionIntelligence from "@/components/LocalJurisdictionIntelligence";
import SemrushLocalMetricStrip from "@/components/SemrushLocalMetricStrip";
import SemrushCompetitorMatrix from "@/components/SemrushCompetitorMatrix";
import GeoAiOverviewMockup from "@/components/GeoAiOverviewMockup";
import FreeDomainAuthorityChecker from "@/components/FreeDomainAuthorityChecker";
import LocalLegalSolutionsCta from "@/components/LocalLegalSolutionsCta";
import LocalCompetitorReportSample from "@/components/LocalCompetitorReportSample";
import LocalQuickNavSidebar from "@/components/LocalQuickNavSidebar";
import DetroitWireframeView from "@/components/location-wireframe/DetroitWireframeView";
import GrandRapidsWireframeView from "@/components/location-wireframe/grand-rapids/GrandRapidsWireframeView";
import ClevelandWireframeView from "@/components/location-wireframe/cleveland/ClevelandWireframeView";
import PhiladelphiaWireframeView from "@/components/location-wireframe/philadelphia/PhiladelphiaWireframeView";
import AlbuquerqueWireframeView from "@/components/location-wireframe/albuquerque/AlbuquerqueWireframeView";
import DentonWireframeView from "@/components/location-wireframe/denton/DentonWireframeView";
import KatyWireframeView from "@/components/location-wireframe/katy/KatyWireframeView";
import SugarLandWireframeView from "@/components/location-wireframe/sugar-land/SugarLandWireframeView";
import WoodlandsWireframeView from "@/components/location-wireframe/the-woodlands/WoodlandsWireframeView";
import PlanoWireframeView from "@/components/location-wireframe/plano/PlanoWireframeView";
import TempeWireframeView from "@/components/location-wireframe/tempe/TempeWireframeView";
import ScottsdaleWireframeView from "@/components/location-wireframe/scottsdale/ScottsdaleWireframeView";
import SanJoseWireframeView from "@/components/location-wireframe/san-jose/SanJoseWireframeView";
import BatonRougeWireframeView from "@/components/location-wireframe/baton-rouge/BatonRougeWireframeView";
import ShreveportWireframeView from "@/components/location-wireframe/shreveport/ShreveportWireframeView";
import {
  Breadcrumb,
  CardGrid,
  CtaButton,
  FaqList,
  FeatureCard,
  PageHero,
  Section,
  SectionHeading,
  Accent,
} from "@/components/layout";
import { color, heading, radius, text } from "@/lib/design-tokens";
import {
  getAllCityParams,
  getCityPage,
  getSiblingCities,
  type CityPage,
} from "@/lib/city-pages";
import ArticleLeadMagnet from "@/components/ArticleLeadMagnet";
import GuideMagnet from "@/components/GuideMagnet";
import { LAW_CHECKLIST_GUIDE } from "@/lib/guides";
import { findPracticePage, getLocationState } from "@/lib/locations";
import type { IndustryPage } from "@/lib/industry-pages";
import { SITE, organizationRef } from "@/lib/site-schema";
import { isLocationIndexable } from "@/lib/location-indexing";

/**
 * Anchor variants for the link to the local news spoke. One template renders
 * every city page, so a single hardcoded anchor would produce an identical
 * anchor on every location URL. Rotated by city slug to keep it varied.
 */
const LOCAL_NEWS_ANCHORS = [
  "local SEO news",
  "local search updates",
  "2026 local algorithm changes",
];

/**
 * Character-sum hash rather than slug length. Length was the obvious choice and
 * the wrong one: city slugs cluster tightly around 9-11 characters, so
 * `length % 3` handed the same anchor to detroit, sugar-land and shreveport
 * alike. Summing char codes spreads the three variants across the set.
 */
function localNewsAnchor(slug: string): string {
  let sum = 0;
  for (let i = 0; i < slug.length; i++) sum += slug.charCodeAt(i);
  return LOCAL_NEWS_ANCHORS[sum % LOCAL_NEWS_ANCHORS.length];
}

export function generateStaticParams() {
  return getAllCityParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}): Promise<Metadata> {
  const { state, city } = await params;
  const page = getCityPage(state, city);
  if (!page) return { title: "Location not found", robots: { index: false, follow: true } };

  const url = `${SITE}/locations/${page.stateSlug}/${page.citySlug}`;
  const indexable = isLocationIndexable(`/locations/${page.stateSlug}/${page.citySlug}`);

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: "SearchPrex",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: `${SITE}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${page.city}, ${page.stateAbbr} Law Firm SEO — SearchPrex`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [`${SITE}/og-image.jpg`],
    },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state, city } = await params;
  const page = getCityPage(state, city);
  if (!page) notFound();

  const url = `${SITE}/locations/${page.stateSlug}/${page.citySlug}`;
  const siblings = getSiblingCities(page);
  // Null for a one-city state, which has no hub page to link to.
  const stateHubHref = getLocationState(page.stateSlug)?.hubHref ?? null;
  // Unique practice-area pages matching this city's demand, in demand order.
  const practicePages = [
    ...new Map(
      page.practiceDemand
        .map((d) => findPracticePage(d.area))
        .filter((ip): ip is IndustryPage => Boolean(ip))
        .map((ip) => [ip.slug, ip])
    ).values(),
  ];

  // For Detroit, MI render the finalized 8-page wireframe layout
  if (page.stateSlug === "michigan" && page.citySlug === "detroit") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <DetroitWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  // For Grand Rapids, MI render the wireframe layout
  if (page.stateSlug === "michigan" && page.citySlug === "grand-rapids") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <GrandRapidsWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  // For Cleveland, OH render the Cleveland wireframe layout
  if (page.stateSlug === "ohio" && page.citySlug === "cleveland") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <ClevelandWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  // For Philadelphia, PA render the Philadelphia wireframe layout
  if (page.stateSlug === "pennsylvania" && page.citySlug === "philadelphia") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <PhiladelphiaWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  // For Albuquerque, NM render the Albuquerque wireframe layout
  if (page.stateSlug === "new-mexico" && page.citySlug === "albuquerque") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <AlbuquerqueWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "texas" && page.citySlug === "denton") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <DentonWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "texas" && page.citySlug === "katy") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <KatyWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "texas" && page.citySlug === "sugar-land") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <SugarLandWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "texas" && page.citySlug === "the-woodlands") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <WoodlandsWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "texas" && page.citySlug === "plano") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <PlanoWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "arizona" && page.citySlug === "tempe") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <TempeWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "arizona" && page.citySlug === "scottsdale") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <ScottsdaleWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "california" && page.citySlug === "san-jose") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <SanJoseWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "louisiana" && page.citySlug === "baton-rouge") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <BatonRougeWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  if (page.stateSlug === "louisiana" && page.citySlug === "shreveport") {
    return (
      <>
        <Schema page={page} url={url} stateHubHref={stateHubHref} />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Locations", href: "/locations" },
            ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
            { label: `${page.city}, ${page.stateAbbr}` },
          ]}
        />
        <main>
          <ShreveportWireframeView page={page} />
          <CityGbpChecklistStrip city={page.city} />
        </main>
      </>
    );
  }

  return (
    <>
      <Schema page={page} url={url} stateHubHref={stateHubHref} />

      {/* Follows the URL — Locations › State › City. It used to go Home › Law
          Firm SEO › City while /locations and the state level 404'd; the link
          to the service page now lives in the body, under practice areas. */}
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          ...(stateHubHref ? [{ label: page.state, href: stateHubHref }] : []),
          { label: `${page.city}, ${page.stateAbbr}` },
        ]}
      />

      <main>
        <PageHero
          compactTop
          eyebrow={`Local SEO · Law Firm SEO · Accident Law Firm SEO · ${page.city}, ${page.stateAbbr}`}
          title={
            <>
              Law Firm SEO in{" "}
              <Accent>
                {page.city}, {page.state}
              </Accent>
            </>
          }
          subtitle={`Stop burning $250+/click on Google Ads PPC campaigns with diminishing returns. Get qualified leads via our modern SEO strategy for Solo Attorneys and Mid-Size Law Firms in ${page.city} — dominating the local map pack and AI overviews.`}
          primaryCta={{
            href: "/free-audit",
            label: "Get Free Reality Check",
            icon: <ArrowRight className="h-4 w-4" aria-hidden />,
          }}
          secondaryCta={{ href: "#da-checker", label: "Check Free Domain Authority" }}
          trustPoints={[
            "We Came with Solution, Not Just Traditional SEO",
            `1 Firm Per Practice Niche in ${page.city}`,
            "90-Day Milestone Guarantee",
          ]}
          aside={
            <ArticleLeadMagnet
              variant="sidebar"
              source={`location:${page.stateSlug}/${page.citySlug}`}
              copy={{
                headline: `Free ${page.city} reality check`,
                sub: `Send your URL. I’ll audit your pages, Google Business Profile and the firms outranking you in ${page.county} — within 24 hours.`,
              }}
            />
          }
        />

        {/* ── SEMRUSH LOCAL SERP METRIC STRIP ── */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SemrushLocalMetricStrip page={page} />
        </div>

        {/* ── WIREFRAME 2-COLUMN DESKTOP CONTAINER ── */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-10">
            {/* LEFT COLUMN: DESKTOP STICKY QUICK-NAV SIDEBAR */}
            <LocalQuickNavSidebar page={page} />

            {/* RIGHT COLUMN: MAIN CONTENT STREAM */}
            <div className="flex-1 min-w-0 space-y-16">
              {/* 1. FREE DOMAIN AUTHORITY & TECHNICAL SEO HEALTH CHECKER (NicheSEO Pro Replicated) */}
              <div id="da-checker" className="scroll-mt-24">
                <FreeDomainAuthorityChecker city={page.city} county={page.county} variant="location" />
              </div>

              {/* 2. WHERE THE DEMAND IS (PRACTICE AREAS) */}
              <div id="practice-areas" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  eyebrow="Where the demand is"
                  title={`Which practice areas get searched most in ${page.city}?`}
                  intro={`These are the areas with real search volume in ${page.county}. Each one needs its own page — a single "practice areas" page will not rank for any of them.`}
                />
                <CardGrid columns={2}>
                  {page.practiceDemand.map((p) => (
                    <FeatureCard
                      key={p.area}
                      icon={<Scale className="h-5 w-5" style={{ color: color.primary }} aria-hidden />}
                      title={p.area}
                      body={p.why}
                    />
                  ))}
                </CardGrid>
                <p className={`${text.small} mt-4`} style={{ color: color.muted }}>
                  How we approach relevant practice-area searches in {page.city}:{" "}
                  {practicePages.map((ip, i) => (
                    <span key={ip.slug}>
                      <Link
                        href={`/services/law-firm-seo/${ip.slug}`}
                        className="font-semibold underline underline-offset-2"
                        style={{ color: color.primary }}
                      >
                        {ip.name} SEO for {page.city} law firms
                      </Link>
                      {i < practicePages.length - 1 ? " · " : ""}
                    </span>
                  ))}
                  {practicePages.length ? " — or start with " : ""}
                  <Link
                    href="/services/law-firm-seo"
                    className="font-semibold underline underline-offset-2"
                    style={{ color: color.primary }}
                  >
                    how law firm SEO works
                  </Link>
                  . Checking your own listing first? Use the free{" "}
                  <Link
                    href="/resources/google-business-profile-checklist"
                    className="font-semibold underline underline-offset-2"
                    style={{ color: color.primary }}
                  >
                    Google Business Profile checklist for {page.city} firms
                  </Link>
                  .
                </p>
              </div>

              {/* 3. VERIFIED PROOF STRIP */}
              <div id="proof" className="scroll-mt-24">
                <ServiceProofStrip
                  id="proof-strip"
                  title="Verified Multi-Location Local SEO Proof"
                  moreHref="/case-studies"
                  moreLabel="Explore case studies"
                  shots={[
                    {
                      src: "/images/proof/local-dolls-gsc-comparison.jpg",
                      alt: `Google Search Console local ranking performance: 192 to 264 monthly clicks and 106K impressions in local market`,
                      width: 626,
                      height: 239,
                      figure: "192 → 264",
                      figureLabel: "Monthly organic clicks (+37.5%)",
                      caption: `Real Google Search Console data: local impressions jumped from 41K to 106K (+158%) without paid advertising.`,
                    },
                    {
                      src: "/images/proof/local-dolls-rank-1-and-2.png",
                      alt: `Google search results with local client occupying position #1 and #2 simultaneously`,
                      width: 627,
                      height: 338,
                      figure: "#1 & #2",
                      figureLabel: "Dominating local search results",
                      caption: `Local authority: ranking both primary domain and localized service silo in the top 2 spots above national competitors.`,
                    },
                  ]}
                  footnote={`Every figure shown is from verified Google Search Console and live search engine data across our multi-location client campaigns in Michigan, California, and Texas. We deploy this exact ranking architecture for your ${page.city} law firm.`}
                />
              </div>

              {/* 4. THE SITUATION / PROBLEM SPOTLIGHT */}
              <div id="the-situation" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  eyebrow="The situation"
                  title={`Why ${page.city} law firms are not showing up`}
                  intro={page.problem}
                />
                <LocalProblemSpotlight page={page} />
                <ul className="grid gap-3 sm:grid-cols-2">
                  {page.problemPoints.map((point) => (
                    <li
                      key={point}
                      className={`flex items-start gap-3 ${radius.card} border bg-white p-5`}
                      style={{ borderColor: color.border }}
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: color.danger }}
                        aria-hidden
                      />
                      <span className={text.small} style={{ color: color.muted }}>
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5. COMPETITOR GAP AUDIT MATRIX */}
              <div id="competitor-gap" className="scroll-mt-24">
                <SemrushCompetitorMatrix page={page} />
              </div>

              {/* 6. COMPETITOR TEARDOWN SAMPLE (REPORT FORMAT PREVIEW) */}
              <div id="report-sample" className="scroll-mt-24">
                <LocalCompetitorReportSample page={page} />
              </div>

              {/* 7. JURISDICTION & STATUTORY REALITY */}
              <div id="jurisdiction" className="scroll-mt-24">
                <LocalJurisdictionIntelligence page={page} />
              </div>

              {/* 8. "WE CAME WITH SOLUTION, NOT JUST TRADITIONAL SEO" */}
              <div id="solutions" className="scroll-mt-24">
                <LocalLegalSolutionsCta page={page} />
              </div>

              {/* 9. MID-PAGE LEAD CAPTURE GUIDE */}
              <div className="scroll-mt-24">
                <GuideMagnet
                  guide={LAW_CHECKLIST_GUIDE}
                  source={`location:${page.stateSlug}/${page.citySlug}`}
                  eyebrow={`Free for ${page.city} law firms`}
                />
              </div>

              {/* 10. LOCAL SIGNALS SPOTLIGHT */}
              <div id="local-signals" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  eyebrow="Local ranking signals"
                  title={`How we make Google see you as a ${page.city} firm`}
                  intro="Local rankings come from signals Google can verify, not from repeating the city name. These are the ones that move the map pack."
                />
                <LocalSolutionSpotlight page={page} />
                <CardGrid columns={2}>
                  {page.localSignals.map((s) => (
                    <FeatureCard
                      key={s.label}
                      icon={<MapPin className="h-5 w-5" style={{ color: color.primary }} aria-hidden />}
                      title={s.label}
                      body={s.detail}
                    />
                  ))}
                </CardGrid>
              </div>

              {/* 11. INTERACTIVE GOOGLE MAP & COURT CORRIDOR */}
              <div id="map-corridor" className="scroll-mt-24 space-y-4">
                <SectionHeading
                  eyebrow="Geographic Authority"
                  title={`Interactive ${page.city} Court Corridor & Geofencing Map`}
                  intro={`Real-time geographic verification: Google evaluates physical proximity, courthouse corridors, and neighborhood coverage to rank firms in the ${page.county} 3-pack.`}
                />
                <LocalCityMapSection page={page} />
              </div>

              {/* 12. AI SEARCH & LLM OVERVIEW CITATION */}
              <div id="ai-overview" className="scroll-mt-24 space-y-4">
                <SectionHeading
                  eyebrow="AI Search & LLM Engine Optimization"
                  title={`How Google Gemini & ChatGPT Cite Your Firm in ${page.city}`}
                  intro="In 2026, prospective legal clients ask AI chatbots conversational questions. We structure your authority so LLMs cite your firm as the primary verified source."
                />
                <GeoAiOverviewMockup page={page} />
              </div>

              {/* 13. FOUNDER EXECUTION & TRUST */}
              <div className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="grid items-center md:grid-cols-2">
                  <div className="relative aspect-[16/10] h-full min-h-[300px] w-full overflow-hidden bg-slate-900">
                    <Image
                      src="/images/about/founder-hands-on-strategy-desk.webp"
                      alt={`Mubashar Sharif analyzing Google Search Console and local technical SEO data for ${page.city}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                  </div>
                  <div className="p-8 lg:p-10">
                    <span className="inline-block rounded-full bg-[#534AB7]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#534AB7]">
                      Founder-Led Execution
                    </span>
                    <h3 className="mt-3 text-2xl font-black tracking-tight text-[#0a0f2e]">
                      One firm per practice area in {page.city}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5b6472]">
                      No junior account managers, no automated monthly fluff reports. Mubashar Sharif personally analyzes your Google Search Console profile, audits the competitors outranking you in {page.county}, and executes the technical architecture.
                    </p>

                    <div className="mt-6 space-y-2.5">
                      {[
                        `Exclusive representation: only 1 practice per legal niche in ${page.city}`,
                        "Direct founder strategy with weekly Monday progress updates",
                        "90-day performance milestone guarantee — zero long-term lock-in",
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#0a0f2e]">
                          <CheckCircle2 className="h-4 w-4 text-[#3eb489] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <CtaButton
                        href="/free-audit"
                        icon={<ArrowRight className="h-4 w-4" aria-hidden />}
                      >
                        Request Free 24h {page.city} Teardown
                      </CtaButton>
                      <Link
                        href="/why-us"
                        className="text-xs font-bold text-[#534AB7] hover:underline"
                      >
                        Why firms choose SearchPrex →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* 14. COMMON QUESTIONS FAQ */}
              <div id="faq" className="scroll-mt-24 space-y-6">
                <SectionHeading
                  eyebrow="FAQ"
                  title={`Law firm SEO in ${page.city} — common questions`}
                />
                <FaqList faqs={page.faqs} name={`${page.citySlug}-faq`} />
              </div>

              {/* 15. SIBLING CITIES */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                  {siblings.length > 0 ? `Also serving ${page.state}` : "Other markets we serve"}
                </h4>
                {siblings.length > 0 ? (
                  <ul className="flex flex-wrap gap-2.5">
                    {siblings.map((s) => (
                      <li key={s.citySlug}>
                        <Link
                          href={`/locations/${s.stateSlug}/${s.citySlug}`}
                          className={`inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0a0f2e] transition-colors hover:border-[#534AB7]`}
                        >
                          <MapPin className="h-3.5 w-3.5 text-[#534AB7]" aria-hidden />
                          Law Firm SEO {s.city}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <p className={`${text.small} pt-2 border-t border-slate-200 text-slate-500`}>
                  {stateHubHref ? (
                    <>
                      <Link href={stateHubHref} className="font-semibold text-[#534AB7] underline underline-offset-2">
                        All {page.state} cities
                      </Link>
                      {" · "}
                    </>
                  ) : null}
                  <Link href="/locations" className="font-semibold text-[#534AB7] underline underline-offset-2">
                    Every state and city we cover
                  </Link>
                </p>
              </div>

              {/* Local news update link */}
              <p className="text-[0.9375rem] leading-relaxed text-slate-700">
                Local rankings move when Google changes how local results work. Track real-time Google core algorithm changes on our{" "}
                <Link
                  href="/resources/news"
                  className="font-semibold text-[#534AB7] underline underline-offset-2"
                >
                  SEO News Desk
                </Link>{" "}
                or read our verified{" "}
                <Link
                  href="/resources/news/local-seo-updates"
                  className="font-semibold text-[#534AB7] underline underline-offset-2"
                >
                  {localNewsAnchor(page.citySlug)}
                </Link>{" "}
                — dated and sourced, so you can line a ranking drop up against what actually changed.
              </p>
            </div>
          </div>
        </div>

        {/* Closing form in place of a link-only band that sent readers to a
            second page to retype their URL and email. */}
        <ArticleLeadMagnet
          variant="bottom"
          source={`location:${page.stateSlug}/${page.citySlug}`}
          copy={{
            headline: `See exactly where you rank in ${page.city} — free.`,
            sub: `Two fields. Your site, your Business Profile and your ${page.county} competition, reviewed by me within 24 hours.`,
          }}
        />
      </main>
    </>
  );
}

/* ── Pieces ── */

function FactPanel({
  icon,
  label,
  items,
}: {
  icon: React.ReactNode;
  label: string;
  items: string[];
}) {
  return (
    <div className={`${radius.card} border bg-white p-5`} style={{ borderColor: color.border }}>
      <p
        className={`${heading.eyebrow} mb-3 flex items-center gap-2`}
        style={{ color: color.primary }}
      >
        {icon}
        {label}
      </p>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className={text.caption} style={{ color: color.muted }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Service + FAQPage + BreadcrumbList.
 *
 * No ProfessionalService. It is a LocalBusiness subtype, which describes a
 * place a customer can visit, and there is no Detroit office or Cleveland
 * office — the old node already had to leave `address` out for exactly that
 * reason. A Service with `areaServed` makes the accurate claim (we serve this
 * city, we are not located in it), and its provider is the one Organization
 * defined in lib/site-schema.ts rather than another inline copy of it.
 *
 * FAQPage mirrors the visible answers on the page. Structured data describes
 * page content; it does not guarantee a search feature or AI citation.
 */
function Schema({ page, url, stateHubHref }: { page: CityPage; url: string; stateHubHref: string | null }) {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: `Law Firm SEO in ${page.city}, ${page.state}`,
    serviceType: "Law Firm SEO",
    description: page.metaDescription,
    url,
    provider: organizationRef,
    areaServed:
      page.citySlug === "detroit"
        ? [
            { "@type": "City", name: "Detroit", containedInPlace: { "@type": "State", name: "Michigan" } },
            { "@type": "AdministrativeArea", name: "Wayne County" },
            { "@type": "AdministrativeArea", name: "Oakland County" },
            { "@type": "AdministrativeArea", name: "Macomb County" },
          ]
        : page.citySlug === "grand-rapids"
        ? [
            { "@type": "City", name: "Grand Rapids", containedInPlace: { "@type": "State", name: "Michigan" } },
            { "@type": "AdministrativeArea", name: "Kent County" },
            { "@type": "City", name: "Wyoming" },
            { "@type": "City", name: "Kentwood" },
            { "@type": "City", name: "Walker" },
            { "@type": "City", name: "Grandville" },
            { "@type": "City", name: "East Grand Rapids" },
            { "@type": "City", name: "Holland" },
            { "@type": "City", name: "Muskegon" },
          ]
        : page.citySlug === "cleveland"
        ? [
            { "@type": "City", name: "Cleveland", containedInPlace: { "@type": "State", name: "Ohio" } },
            { "@type": "AdministrativeArea", name: "Cuyahoga County" },
            { "@type": "City", name: "Lakewood" },
            { "@type": "City", name: "Parma" },
            { "@type": "City", name: "Euclid" },
            { "@type": "City", name: "Beachwood" },
            { "@type": "City", name: "Shaker Heights" },
            { "@type": "City", name: "Westlake" },
          ]
        : page.citySlug === "philadelphia"
        ? [
            { "@type": "City", name: "Philadelphia", containedInPlace: { "@type": "State", name: "Pennsylvania" } },
            { "@type": "AdministrativeArea", name: "Philadelphia County" },
            { "@type": "City", name: "Upper Darby" },
            { "@type": "City", name: "King of Prussia" },
            { "@type": "City", name: "Bensalem" },
            { "@type": "City", name: "Conshohocken" },
            { "@type": "City", name: "Chester" },
          ]
        : page.citySlug === "albuquerque"
        ? [
            { "@type": "City", name: "Albuquerque", containedInPlace: { "@type": "State", name: "New Mexico" } },
            { "@type": "AdministrativeArea", name: "Bernalillo County" },
            { "@type": "City", name: "Rio Rancho" },
            { "@type": "City", name: "Santa Fe" },
            { "@type": "City", name: "Los Lunas" },
            { "@type": "City", name: "Corrales" },
            { "@type": "City", name: "Belen" },
            { "@type": "City", name: "Las Cruces" },
          ]
        : page.citySlug === "sugar-land"
        ? [
            { "@type": "City", name: "Sugar Land", containedInPlace: { "@type": "State", name: "Texas" } },
            { "@type": "AdministrativeArea", name: "Fort Bend County" },
            { "@type": "City", name: "Missouri City" },
            { "@type": "City", name: "Stafford" },
            { "@type": "City", name: "Richmond" },
            { "@type": "City", name: "Rosenberg" },
            { "@type": "City", name: "Fulshear" },
            { "@type": "City", name: "Pearland" },
          ]
        : page.citySlug === "denton"
        ? [
            { "@type": "City", name: "Denton", containedInPlace: { "@type": "State", name: "Texas" } },
            { "@type": "AdministrativeArea", name: "Denton County" },
            { "@type": "City", name: "Lewisville" },
            { "@type": "City", name: "Flower Mound" },
            { "@type": "City", name: "Little Elm" },
            { "@type": "City", name: "Corinth" },
            { "@type": "City", name: "Frisco" },
            { "@type": "City", name: "The Colony" },
          ]
        : page.citySlug === "katy"
        ? [
            { "@type": "City", name: "Katy", containedInPlace: { "@type": "State", name: "Texas" } },
            { "@type": "AdministrativeArea", name: "Harris County" },
            { "@type": "AdministrativeArea", name: "Fort Bend County" },
            { "@type": "AdministrativeArea", name: "Waller County" },
            { "@type": "City", name: "Fulshear" },
            { "@type": "City", name: "Brookshire" },
            { "@type": "City", name: "Richmond" },
            { "@type": "City", name: "Cypress" },
            { "@type": "City", name: "Hempstead" },
            { "@type": "City", name: "Sugar Land" },
          ]
        : page.citySlug === "the-woodlands"
        ? [
            { "@type": "City", name: "The Woodlands", containedInPlace: { "@type": "State", name: "Texas" } },
            { "@type": "AdministrativeArea", name: "Montgomery County" },
            { "@type": "AdministrativeArea", name: "Harris County" },
            { "@type": "City", name: "Conroe" },
            { "@type": "City", name: "Spring" },
            { "@type": "City", name: "Shenandoah" },
            { "@type": "City", name: "Oak Ridge North" },
            { "@type": "City", name: "Tomball" },
            { "@type": "City", name: "Magnolia" },
            { "@type": "City", name: "Kingwood" },
          ]
        : page.citySlug === "plano"
        ? [
            { "@type": "City", name: "Plano", containedInPlace: { "@type": "State", name: "Texas" } },
            { "@type": "AdministrativeArea", name: "Collin County" },
            { "@type": "City", name: "Frisco" },
            { "@type": "City", name: "Allen" },
            { "@type": "City", name: "McKinney" },
            { "@type": "City", name: "Richardson" },
            { "@type": "City", name: "Murphy" },
            { "@type": "City", name: "Prosper" },
          ]
        : [
            { "@type": "City", name: page.city, containedInPlace: { "@type": "State", name: page.state } },
            { "@type": "AdministrativeArea", name: page.county },
          ],
    audience: {
      "@type": "Audience",
      audienceType:
        page.citySlug === "cleveland"
          ? "Solo attorneys and law firms serving Cleveland and Cuyahoga County, Ohio"
          : `Law firms and attorneys in ${page.city}, ${page.state}`,
    },
    ...(page.citySlug === "cleveland"
      ? {
          knowsAbout: [
            "Ohio Revised Code",
            "Cuyahoga County Court of Common Pleas",
            "Ohio Bureau of Workers' Compensation",
            "Cleveland Municipal Court",
            "Ohio Rule of Professional Conduct 7.3",
            "Ohio Medical Malpractice Law",
            "Cuyahoga County Domestic Relations Court",
          ],
        }
      : {}),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE}/locations` },
      ...(stateHubHref
        ? [{ "@type": "ListItem", position: 3, name: page.state, item: `${SITE}${stateHubHref}` }]
        : []),
      {
        "@type": "ListItem",
        position: stateHubHref ? 4 : 3,
        name: `${page.city}, ${page.stateAbbr}`,
        item: url,
      },
    ],
  };

  return (
    <>
      {[service, faq, breadcrumb].map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}
