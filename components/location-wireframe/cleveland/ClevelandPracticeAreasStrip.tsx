"use client";

import React from "react";
import Marquee from "@/components/Marquee";

const PRACTICE_AREAS = [
  "Personal injury",
  "Criminal defense & OVI",
  "Family law & divorce",
  "Workers' compensation",
  "Medical malpractice",
];

const PARTNERS = ["Zapier", "CallRail", "Unbounce", "Lawmatics", "CosmoLex"];

export default function ClevelandPracticeAreasStrip() {
  return (
    <section
      aria-labelledby="cleveland-practice-areas-heading"
      className="overflow-hidden border-b border-slate-200 bg-slate-50 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
            Cleveland law firm SEO & intake
          </p>
          <h2
            id="cleveland-practice-areas-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
          >
            Built for professional law firms in Cleveland
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Local search and intake support for firms serving clients across Cleveland and Cuyahoga County.
          </p>
        </div>

        <div className="mt-7 min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white py-4 shadow-sm">
          <Marquee speed={36} fadeColor="#ffffff" className="min-w-0 max-w-full py-1">
            {PRACTICE_AREAS.map((practice) => (
              <span
                key={practice}
                className="inline-flex min-h-11 shrink-0 items-center rounded-xl border border-slate-200 bg-slate-50 px-5 text-sm font-bold text-slate-800"
              >
                {practice}
              </span>
            ))}
          </Marquee>
        </div>

        <div className="mt-7">
          <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-600">
            Legal technology &amp; marketing partners
          </p>
          <div className="mt-3 min-w-0 overflow-hidden rounded-2xl border border-blue-950/10 bg-gradient-to-r from-[#0a2862] via-[#0d3b87] to-[#0a2862] py-4">
            <Marquee speed={40} fadeColor="#0d3b87" className="min-w-0 max-w-full py-1">
              {PARTNERS.map((partner) => (
                <span
                  key={partner}
                  className="inline-flex min-h-11 shrink-0 items-center rounded-lg border border-white/20 bg-white px-5 text-sm font-extrabold text-blue-950 shadow-sm"
                >
                  {partner}
                </span>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}
