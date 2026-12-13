"use client";

import React from "react";
import { ExternalLink } from "lucide-react";

const PRACTICE_AREAS = [
  "Personal injury",
  "Criminal defense & OVI",
  "Family law & divorce",
  "Workers' compensation",
  "Medical malpractice",
];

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

        <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <ul className="flex flex-wrap justify-center gap-2" aria-label="Practice areas supported">
            {PRACTICE_AREAS.map((practice) => (
              <li key={practice} className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-center text-sm font-bold text-slate-800">
                {practice}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 grid gap-5 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-900">
              SearchPrex solution · Mohsin Tech delivery partner
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              SearchPrex plans the intake-efficiency approach for Cleveland and Cuyahoga County law firms; Mohsin Tech handles the AI-based call-operator system.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            <a href="https://clutch.co/profile/searchprex" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-800 transition-colors hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
              Find SearchPrex on Clutch <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a href="https://www.designrush.com/agency/profile/searchprex" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-800 transition-colors hover:border-blue-400 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700">
              Find SearchPrex on DesignRush <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
