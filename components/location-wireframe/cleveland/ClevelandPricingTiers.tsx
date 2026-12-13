"use client";

import React from "react";
import { Check, ArrowRight, Sparkles, ExternalLink } from "lucide-react";
import { CODESLOCI_SOLO_TRIAL_URL } from "@/lib/codesloci-offer";

const TIERS = [
  {
    name: "Solo",
    price: "$1,200",
    period: "/month",
    description: "Designed for solo practitioners dominating a single legal niche in Cleveland.",
    highlight: false,
    badge: null,
    features: [
      "1 primary practice area (e.g. Injury or Workers' Comp)",
      "Google Business Profile 3-pack optimization",
      "5 core Cuyahoga County ranking pages",
      "Free 14-day Codesloci Intake Efficiency trial included",
      "Dynamic call tracking with Whisper attribution",
      "Monthly ROI and signed case ledger",
      "Direct email access to CEO Mubashar Sharif",
    ],
    ctaLabel: "Start Solo Engagement",
  },
  {
    name: "Growth",
    price: "$1,800",
    period: "/month",
    description: "Ideal for boutique 2–5 attorney firms expanding into suburbs and capturing AI search.",
    highlight: true,
    badge: "Recommended",
    features: [
      "2 core practice areas (e.g. Injury + Criminal Defense)",
      "Suburban expansion silos (Lakewood, Parma, Beachwood)",
      "Ohio Bar & high-trust legal citation sprint",
      "Google AI Overview & LLM citation tracking",
      "Intake suite: missed-call text-back & lead scoring",
      "Bi-weekly strategy calls with CEO Mubashar Sharif",
    ],
    ctaLabel: "Start Growth Engagement",
  },
  {
    name: "Firm",
    price: "$2,500",
    period: "/month",
    description: "Full-scale market dominance for mid-size practices seeking to displace regional giants.",
    highlight: false,
    badge: null,
    features: [
      "Multiple practice groups & partner-level silos",
      "Complete Cuyahoga County & Summit County (Akron) coverage",
      "Aggressive high-authority media mentions & digital PR",
      "Multi-attorney call routing & intake leak audit",
      "Dedicated partner reporting dashboard",
      "Weekly executive strategy and market teardowns",
    ],
    ctaLabel: "Start Firm Engagement",
  },
];

export default function ClevelandPricingTiers() {
  const handleCta = () => {
    const el = document.getElementById("reality-check");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
            07 · What you pay
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight">
            Cleveland Law Firm SEO Pricing
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Choose a monthly scope based on your priority practice areas and service geography. See our{" "}
            <a href="/services/law-firm-seo" className="font-semibold text-neutral-900 underline hover:text-neutral-950">
              law firm SEO services
            </a>{" "}
            are 100% month-to-month. Every dollar builds compounding digital equity your practice owns forever:
          </p>
        </div>

        {/* Pricing Cards Grid with enhanced animations */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`group rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 relative cursor-default ${
                tier.highlight
                  ? "border-2 border-neutral-900 bg-gradient-to-b from-slate-50 via-white to-white shadow-xl shadow-slate-100/70 ring-2 ring-neutral-900/20 hover:-translate-y-2.5 hover:shadow-2xl hover:shadow-sm"
                  : "border-2 border-slate-200 bg-white shadow-xs hover:-translate-y-2 hover:border-neutral-900/40 hover:shadow-xl hover:shadow-sm"
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3.5 left-8 rounded-full bg-neutral-900 px-3.5 py-1 text-xs font-extrabold text-white shadow-md flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3 text-slate-200" />
                  <span>{tier.badge}</span>
                </div>
              )}

              <div>
                <h3 className="text-2xl font-extrabold text-neutral-950 group-hover:text-neutral-900 transition-colors duration-200">
                  {tier.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed min-h-[40px]">
                  {tier.description}
                </p>

                <div className="mt-5 pb-5 border-b border-slate-100">
                  <div className="flex items-baseline">
                    <span className="font-mono text-4xl sm:text-5xl font-black text-neutral-950">
                      {tier.price}
                    </span>
                    <span className="text-sm font-semibold text-slate-500 ml-1">
                      {tier.period}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                    What's Included:
                  </span>
                  <ul className="space-y-2.5">
                    {tier.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <Check className="h-4 w-4 text-neutral-800 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 space-y-2.5">
                <button
                  onClick={handleCta}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3.5 px-6 text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer ${
                    tier.highlight
                      ? "bg-neutral-900 hover:bg-neutral-800 text-white shadow-md shadow-sm hover:shadow-lg hover:shadow-sm hover:scale-[1.02] active:scale-[0.98]"
                      : "border-2 border-slate-200 bg-slate-50 text-neutral-950 hover:border-neutral-900 hover:bg-white hover:scale-[1.01] active:scale-[0.99]"
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
                {tier.name === "Solo" && (
                  <a
                    href={CODESLOCI_SOLO_TRIAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 py-2.5 px-4 text-xs font-bold text-emerald-900 transition-colors"
                  >
                    <span>Or Start Free 14-Day Solo Intake Trial (Codesloci)</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-slate-500">
          All plans are billed monthly and described as month-to-month, with 30 days’ notice to pause. Confirm the final scope, deliverables, and terms in the written agreement.
        </p>

      </div>
    </section>
  );
}
