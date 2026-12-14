"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award,
  ExternalLink,
  X,
  FileCheck2,
  ZoomIn,
  Linkedin,
} from "lucide-react";

interface CertificateItem {
  title: string;
  category: string;
  issuer: string;
  certId: string;
  examId: string;
  expires: string;
  imgSrc: string;
  summary: string;
}

const CERTIFICATES: CertificateItem[] = [
  {
    title: "On-Page SEO and AI Search Essentials with Semrush",
    category: "AI Search, GEO & On-Page Architecture",
    issuer: "Semrush Academy",
    certId: "6ccc15ccf5",
    examId: "Exam id-25",
    expires: "16.11.2027",
    imgSrc: "/images/certificates/semrush-onpage-ai-search.webp",
    summary:
      "Semrush Academy coursework covering on-page SEO and evolving AI search experiences.",
  },
  {
    title: "How to Optimize for Mobile: The CRAFT of Mobile SEO",
    category: "Mobile Performance & Local Conversion (CRAFT)",
    issuer: "Semrush Academy",
    certId: "0bdda3567e",
    examId: "Exam id-15",
    expires: "16.11.2027",
    imgSrc: "/images/certificates/semrush-mobile-seo.webp",
    summary:
      "Semrush Academy coursework on mobile experience and optimization fundamentals.",
  },
];

export default function ClevelandFounderBio() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section className="border-b border-slate-200 bg-slate-50/70 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:space-y-12 sm:px-6 lg:px-8">
        
        {/* 1. Main Founder Bio Card */}
        <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            
            {/* Left Image Column */}
            <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[380px] bg-slate-900 overflow-hidden">
              <Image
                src="/images/mubashar-sharif.jpg"
                alt="Mubashar Sharif, CEO and Founder of SearchPrex, reviewing technical legal SEO audits"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent lg:hidden" />
              <div className="absolute bottom-4 left-4 right-4 text-white lg:hidden">
                <span className="font-mono text-xs uppercase text-slate-200 font-bold">
                  CEO & Principal Strategist
                </span>
                <h4 className="text-lg font-bold">Mubashar Sharif</h4>
              </div>
            </div>

            {/* Right Bio Column */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-neutral-900 transition-transform group-hover:scale-105">
                <Award className="h-3.5 w-3.5" />
                <span>The Brain Behind It · Direct CEO Engagement</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight">
                Founder-Led Execution: Mubashar Sharif
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                I personally review each Cleveland engagement, starting with the firm’s search visibility, priority practice areas, and the locations it serves.
              </p>

              {/* Credentials and review approach */}
              <div className="flex flex-wrap gap-2 pt-1">
                <a href="/images/certificates/semrush-onpage-ai-search.webp" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                  <CheckCircle2 className="h-3.5 w-3.5 text-neutral-800" />
                  Semrush Academy Certificates
                  <ExternalLink className="h-3 w-3" />
                </a>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-neutral-800" />
                  Founder-led project review
                </span>
                <a
                  href="https://www.linkedin.com/in/mubashar-sharif-senior-seo-analyst/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                  aria-label="View Mubashar Sharif's LinkedIn profile (opens in a new tab)"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#0A66C2]" aria-hidden="true" />
                  Mubashar on LinkedIn
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://mubasharshahzad26.github.io/Mubashar-Shahzad-Senior-SEO-Analyst-/#case-studies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                  aria-label="View Mubashar Sharif's SEO portfolio and case studies (opens in a new tab)"
                >
                  SEO portfolio &amp; case studies
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://clutch.co/profile/searchprex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                  aria-label="View SearchPrex's Clutch company profile (opens in a new tab)"
                >
                  Clutch company profile
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://www.designrush.com/agency/profile/searchprex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                  aria-label="View SearchPrex's DesignRush agency profile (opens in a new tab)"
                >
                  DesignRush agency profile
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
                <a
                  href="#reality-check"
                  className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white px-6 py-3.5 text-sm font-bold shadow-md shadow-sm transition-all hover:scale-105 active:scale-95"
                >
                  <span>Request 24h Review from Mubashar</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <Link
                  href="/about"
                  className="text-xs font-bold text-neutral-900 hover:underline"
                >
                  Learn more about our methodology →
                </Link>
              </div>

            </div>

          </div>
        </div>

        {/* 2. Semrush Academy certificates */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neutral-900 mb-2">
                <FileCheck2 className="w-3.5 h-3.5 text-neutral-800" />
                Semrush Academy Certificates
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
                Semrush Academy Credentials
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                View the two current Semrush Academy certificates and their course topics. These credentials describe completed coursework; they are not a guarantee of rankings or client results.
              </p>
            </div>
            <div className="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 flex-shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Semrush Academy · Valid Thru 2027</span>
            </div>
          </div>

          {/* Certificate Cards Grid */}
          <div className="mt-6 grid grid-cols-1 items-stretch gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-2">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.certId}
                className="group relative flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-5"
              >
                <div>
                  
                  {/* Certificate Image Thumbnail with Click to Expand */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View full certificate: ${cert.title}`}
                    className="group/img relative mb-4 block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-left sm:mb-5"
                  >
                    <Image
                      src={cert.imgSrc}
                      alt={`${cert.title} - Semrush Academy Certificate awarded to Mubashar Sharif`}
                      fill
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-cover transition-transform duration-500 group-hover/img:scale-105"
                    />
                    <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-bold text-xs">
                      <ZoomIn className="w-4 h-4" />
                      <span>Click to Inspect Full Certificate</span>
                    </div>
                    <div className="absolute top-2.5 right-2.5 bg-neutral-950/80 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded-md font-semibold border border-white/20">
                      ID: {cert.certId}
                    </div>
                  </button>

                  {/* Header Details */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <span className="min-w-0 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {cert.issuer} · {cert.examId}
                    </span>
                    <span className="inline-flex max-w-full items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-bold leading-snug text-emerald-700 sm:text-[11px]">
                      <CheckCircle2 className="h-3 w-3 shrink-0" />
                      Active (Exp. {cert.expires})
                    </span>
                  </div>

                  <h4 className="mt-2 text-lg font-bold leading-snug text-neutral-950 sm:text-xl">
                    {cert.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {cert.summary}
                  </p>
                </div>

                {/* Bottom Action */}
                <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-slate-200/80 pt-4 sm:flex-row sm:items-center">
                  <a
                    href={cert.imgSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-950 hover:underline"
                  >
                    <span>Open certificate image</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[11px] font-mono text-slate-600">
                    Mubashar Sharif
                  </span>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      {/* 3. Certificate Lightbox Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-neutral-950/85 p-3 backdrop-blur-sm sm:p-6">
          <div className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:p-6">
            
            <div className="mb-4 flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-xs">
                  {selectedCert.issuer} · {selectedCert.category}
                </span>
                <h4 className="text-base font-bold text-neutral-950 sm:text-xl">
                  {selectedCert.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg p-2 text-slate-500 hover:text-neutral-950 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close certificate modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full-view Certificate Image */}
            <div className="relative w-full aspect-[16/11] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              <Image
                src={selectedCert.imgSrc}
                alt={selectedCert.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>

            {/* Verification Metadata Footer */}
            <div className="mt-4 flex flex-col gap-3 border-t border-slate-200 pt-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Awarded to: <strong className="text-neutral-950">Mubashar Sharif</strong></span>
                <span aria-hidden="true">·</span>
                <span>Certificate ID: <strong className="break-all font-mono text-neutral-950">{selectedCert.certId}</strong></span>
                <span aria-hidden="true">·</span>
                <span>Exam: <strong className="font-mono text-neutral-950">{selectedCert.examId}</strong></span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold text-emerald-700 sm:shrink-0">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Verified Active through {selectedCert.expires}</span>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
