import React from "react";
import { MapPin } from "lucide-react";

const CUYAHOGA_COMMUNITIES = [
  "Cleveland",
  "Lakewood",
  "Parma",
  "Euclid",
  "Beachwood",
  "Shaker Heights",
  "Westlake",
];

export default function ClevelandCoverage() {
  return (
    <section id="cleveland-coverage" className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-700">
            <MapPin className="h-3.5 w-3.5" />
            Local SEO coverage
          </div>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Cleveland and Cuyahoga County service areas
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
            Local SEO planning starts with the communities and courts your firm actually serves. We map location signals and useful page content to that real service area; a city name alone is not a reason to create another landing page.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {CUYAHOGA_COMMUNITIES.map((community) => (
              <li key={community} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700">
                {community}
              </li>
            ))}
          </ul>
        </div>
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h3 className="font-bold text-slate-950">Keep local details accurate</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Court, county, and Ohio-specific legal information should be included only when it is relevant to the firm’s work and reviewed by the firm before publication.
          </p>
          <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-600">
            Akron is in Summit County, a separate market from Cuyahoga County. Include it only when the firm serves that area and the engagement covers it.
          </p>
        </aside>
      </div>
    </section>
  );
}
