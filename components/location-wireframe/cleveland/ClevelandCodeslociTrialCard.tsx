"use client";

import React from "react";
import { ArrowRight, ExternalLink, Play, Sparkles } from "lucide-react";
import Marquee from "@/components/Marquee";
import {
  CODESLOCI_DEMO_URL,
  CODESLOCI_SOLO_TRIAL_URL,
} from "@/lib/codesloci-offer";

const STACK_TOOLS = [
  "Codesloci Intake Efficiency",
  "Clio",
  "Filevine",
  "Lawmatics",
  "PracticePanther",
  "MyCase",
];

export default function ClevelandCodeslociTrialCard() {
  return (
    <section
      id="solo-intake-trial"
      aria-labelledby="codesloci-intake-heading"
      className="relative isolate overflow-hidden border-y border-blue-900/20 bg-gradient-to-br from-[#071c45] via-[#0b3478] to-[#082352] py-12 text-white sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#93c5fd_1px,transparent_1px)] [background-size:22px_22px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-100">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              SearchPrex × Codesloci
            </span>

            <h2
              id="codesloci-intake-heading"
              className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Help every prospective client get a response.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
              See how Codesloci Intake Efficiency uses AI operators to respond to incoming queries. Watch the demo, then explore the free trial for your firm.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CODESLOCI_SOLO_TRIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-extrabold text-blue-950 shadow-lg transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-900"
              >
                Start the free trial <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CODESLOCI_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/5 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="h-4 w-4" aria-hidden="true" /> Watch the AI intake demo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white p-5 text-slate-950 shadow-2xl sm:p-7">
            <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-600">
              Codesloci works with your firm's stack
            </p>
            <div className="mt-4 rounded-xl bg-slate-50 py-5">
              <Marquee speed={32} fadeColor="#f8fafc" className="py-1">
                {STACK_TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className={`inline-flex min-h-10 items-center rounded-lg border px-4 text-sm font-bold shadow-sm ${
                      tool === "Codesloci Intake Efficiency"
                        ? "border-blue-200 bg-blue-900 text-white"
                        : "border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    {tool}
                  </span>
                ))}
              </Marquee>
            </div>
            <p className="mt-4 text-center text-xs leading-relaxed text-slate-600">
              See the demo to check how AI-assisted intake fits your firm's current workflow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
