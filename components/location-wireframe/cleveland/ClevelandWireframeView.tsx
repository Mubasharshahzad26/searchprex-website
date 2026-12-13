"use client";

import React from "react";
import type { CityPage } from "@/lib/city-pages";
import ClevelandHero from "./ClevelandHero";
import ClevelandPricingTiers from "./ClevelandPricingTiers";
import ClevelandFounderBio from "./ClevelandFounderBio";
import ClevelandFaqAndCta from "./ClevelandFaqAndCta";
import ClevelandCoverage from "./ClevelandCoverage";
import ClevelandPpcVsSeoTable from "./ClevelandPpcVsSeoTable";
import LocationLocalCaseStudies from "../LocationLocalCaseStudies";
import ClevelandCodeslociStickyBar from "./ClevelandCodeslociStickyBar";
import ClevelandPracticeDesksGrid from "./ClevelandPracticeDesksGrid";

interface ClevelandWireframeViewProps {
  page: CityPage;
}

export default function ClevelandWireframeView({ page }: ClevelandWireframeViewProps) {
  return (
    <div className="w-full bg-white font-sans text-slate-900 selection:bg-neutral-900 selection:text-white">
      <ClevelandCodeslociStickyBar />
      <ClevelandHero />
      <LocationLocalCaseStudies page={page} />
      <ClevelandFounderBio />
      <ClevelandPricingTiers />
      <ClevelandPracticeDesksGrid />
      <ClevelandCoverage />
      <ClevelandPpcVsSeoTable />
      <ClevelandFaqAndCta faqs={page.faqs} />
    </div>
  );
}
