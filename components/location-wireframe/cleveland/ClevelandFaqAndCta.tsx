import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, HelpCircle } from "lucide-react";

interface ClevelandFaq {
  q: string;
  a: string;
}

export default function ClevelandFaqAndCta({ faqs }: { faqs: ClevelandFaq[] }) {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-neutral-950">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Cleveland Law Firm SEO</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
            Cleveland Law Firm SEO FAQs
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Scope, pricing, local coverage, and how to evaluate progress.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="group rounded-xl border border-slate-200 bg-white p-5 open:bg-slate-50 sm:p-6">
              <summary className="cursor-pointer list-none pr-8 text-base font-bold text-neutral-950 marker:hidden">
                {faq.q}
              </summary>
              <p className="mt-3 border-t border-slate-200 pt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {faq.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8">
          <div className="mb-5 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-neutral-900" />
            <h3 className="text-xl font-bold text-neutral-950">Related legal marketing guides</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/blog/ohio-rule-7-3-ai-legal-intake-compliance" className="rounded-xl border border-slate-200 p-5 hover:border-slate-400">
              <span className="font-semibold text-neutral-950">Ohio Rule 7.3 and inbound legal intake</span>
              <span className="mt-2 flex items-center gap-1 text-sm text-slate-600">Read the guide <ArrowRight className="h-3.5 w-3.5" /></span>
            </Link>
            <Link href="/blog/cuyahoga-county-law-firm-seo-vs-ppc-roi" className="rounded-xl border border-slate-200 p-5 hover:border-slate-400">
              <span className="font-semibold text-neutral-950">Law firm SEO and paid search in Cuyahoga County</span>
              <span className="mt-2 flex items-center gap-1 text-sm text-slate-600">Read the comparison <ArrowRight className="h-3.5 w-3.5" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-neutral-900 py-14 text-center text-white lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-300">Complimentary Cleveland SEO review</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">See where your firm can improve local visibility</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-200">Share your firm website and priority practice area. Mubashar reviews each request and follows up with findings.</p>
          <a href="#reality-check" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-neutral-950 hover:bg-slate-100">
            Request a Cleveland SEO audit <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
