"use client";

import React from "react";
import { Check, Sparkles } from "lucide-react";

const COMPARISON_ROWS = [
  {
    feature: "Time to visibility",
    ppc: "Paid visibility can begin after campaign setup and approval. Timing and lead volume vary.",
    seo: "Organic visibility usually takes sustained technical, content, and local work. Timing varies by site and competition.",
  },
  {
    feature: "When work or spend pauses",
    ppc: "Ads stop serving when the campaign is paused or its budget is exhausted.",
    seo: "Published content remains, but rankings and local visibility can change and still need maintenance.",
  },
  {
    feature: "Local search",
    ppc: "Eligible ad formats may appear in sponsored placements for selected searches.",
    seo: "Local SEO can improve a firm's website and business-profile relevance; placement is not guaranteed.",
  },
  {
    feature: "Content and AI search visibility",
    ppc: "Paid ads buy placements in the ad inventory; they do not determine organic citations.",
    seo: "Useful, accurate content may be eligible to appear in organic search and AI-generated results; inclusion is not assured.",
  },
  {
    feature: "Measurement",
    ppc: "Track campaign impressions, clicks, spend, and attributed inquiries where tracking is configured.",
    seo: "Track organic and local impressions, clicks, and attributed inquiries where tracking is configured.",
  },
  {
    feature: "Cost model",
    ppc: "Advertisers set campaign budgets and may pay for clicks or other campaign outcomes.",
    seo: "SEO is an ongoing service investment; rankings, traffic, and case volume are not guaranteed.",
  },
  {
    feature: "How to choose",
    ppc: "Useful when a firm needs paid reach or wants to test a specific campaign.",
    seo: "Useful for building a durable organic and local search foundation over time.",
  },
];

export default function ClevelandPpcVsSeoTable() {
  return (
    <section className="border-b border-slate-200 bg-slate-50/60 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
            Channel comparison
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight">
            Organic SEO and Google Ads serve different roles
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Paid search and SEO can work together. The right mix depends on your goals, budget, and current lead quality. Learn about our{" "}
            <a href="/services/law-firm-seo" className="font-semibold text-neutral-900 underline hover:text-neutral-950">
              law firm SEO services
            </a>{" "}
            and compare its scope with the paid campaigns you already run:
          </p>
        </div>

        {/* Comparison Table Container */}
        <div className="mt-10 overflow-hidden rounded-3xl border-2 border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-2xl hover:shadow-sm hover:border-neutral-900/30">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-4.5 px-6 text-sm font-extrabold text-slate-900 bg-slate-100/80 w-1/3">
                    What You Get
                  </th>
                  <th className="py-4.5 px-6 text-sm font-extrabold text-slate-700 bg-slate-50 w-1/3">
                    Google Ads (PPC)
                  </th>
                  <th className="py-4.5 px-6 text-sm font-extrabold text-white bg-gradient-to-r from-[#171717] to-[#262626] w-1/3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-slate-200" />
                      <span>SearchPrex Legal SEO</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx} className="group hover:bg-slate-50/40 transition-colors duration-200">
                    <td className="py-4 px-6 font-bold text-neutral-950 bg-slate-50/30 group-hover:bg-transparent transition-colors">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-600 leading-relaxed group-hover:text-slate-800 transition-colors">
                      {row.ppc}
                    </td>
                    <td className="py-4 px-6 font-medium text-slate-800 bg-slate-100/20 group-hover:bg-slate-100/40 leading-relaxed transition-colors">
                      <div className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-neutral-800 shrink-0 mt-0.5 transition-transform group-hover:scale-110" />
                        <span className="font-semibold text-slate-900">{row.seo}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
            <span>These are general channel characteristics, not a forecast for a particular firm.</span>
            <span className="font-semibold text-neutral-900">Use attributed lead quality and cost to guide budget decisions.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
