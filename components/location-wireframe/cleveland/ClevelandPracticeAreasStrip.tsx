"use client";

import React from "react";
import Link from "next/link";
import Marquee from "@/components/Marquee";

const PARTNERS = [
  {
    name: "Codesloci",
    role: "Intake-efficiency technology partner",
    detail: "Supports the technology behind SearchPrex's intake-efficiency solution.",
    mark: "C",
  },
  {
    name: "Mohsin Tech",
    role: "AI call-operator delivery partner",
    detail: "Supports the AI-based call-operator system used in the solution.",
    mark: "M",
  },
];

const PRACTICE_AREAS = [
  { label: "Personal injury", href: "/locations/ohio/cleveland/personal-injury" },
  { label: "Criminal defense & OVI", href: "/locations/ohio/cleveland/criminal-defense" },
  { label: "Family law & divorce", href: "/locations/ohio/cleveland/family-law" },
  { label: "Workers' compensation", href: "/locations/ohio/cleveland/workers-compensation" },
  { label: "Medical malpractice", href: "/locations/ohio/cleveland/medical-malpractice" },
];

function PartnerCard({ partner }: { partner: (typeof PARTNERS)[number] }) {
  return (
    <article className="flex w-[min(82vw,22rem)] shrink-0 items-center gap-4 rounded-2xl border border-white/20 bg-white px-5 py-4 text-slate-900 shadow-lg sm:w-[24rem] sm:px-6 sm:py-5">
      <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-950 text-xl font-black text-white ring-1 ring-blue-900">
        {partner.mark}
      </span>
      <div className="min-w-0">
        <h3 className="text-lg font-extrabold tracking-tight sm:text-xl">{partner.name}</h3>
        <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-blue-800 sm:text-sm">{partner.role}</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{partner.detail}</p>
      </div>
    </article>
  );
}

export default function ClevelandPracticeAreasStrip() {
  return (
    <section aria-labelledby="cleveland-partners-heading" className="overflow-hidden bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#0a285d] via-[#103d86] to-[#082454] py-9 text-white shadow-xl sm:py-12">
          <div className="px-5 text-center sm:px-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-200">Cleveland law firm intake solution</p>
            <h2 id="cleveland-partners-heading" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              Built by SearchPrex, with specialist partners
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
              SearchPrex shapes the local strategy for solo attorneys and law firms in Cleveland and Cuyahoga County. Codesloci and Mohsin Tech support the solution's technology and delivery.
            </p>
          </div>

          <div className="mt-7 hidden sm:block">
            <Marquee speed={32} fadeColor="#103d86" className="py-2">
              {PARTNERS.map((partner) => <PartnerCard key={partner.name} partner={partner} />)}
            </Marquee>
          </div>

          <div className="mx-auto mt-7 grid max-w-3xl grid-cols-1 gap-3 px-4 sm:hidden">
            {PARTNERS.map((partner) => <PartnerCard key={partner.name} partner={partner} />)}
          </div>

          <div className="mt-7 border-t border-white/15 px-5 pt-5 sm:px-8">
            <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-200">Related Cleveland practice areas</p>
            <nav aria-label="Cleveland law firm practice areas" className="mx-auto mt-3 flex max-w-5xl flex-wrap justify-center gap-2">
              {PRACTICE_AREAS.map((practice) => (
                <Link key={practice.href} href={practice.href} className="inline-flex min-h-10 items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-center text-xs font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-blue-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm">
                  {practice.label}
                </Link>
              ))}
            </nav>
            <p className="mx-auto mt-4 max-w-3xl text-center text-xs leading-relaxed text-blue-100/90">
              Partner roles are described for this SearchPrex solution; availability and implementation scope are confirmed with each firm.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
