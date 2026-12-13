import React from "react";
import Link from "next/link";
import { ArrowRight, Bell, CheckCircle2, Filter, MessageCircle, Settings2 } from "lucide-react";

const SERVICE_AREAS = ["Cleveland", "Lakewood", "Parma", "Euclid", "Beachwood", "Shaker Heights", "Westlake"];

const INTAKE_STEPS = [
  {
    icon: Filter,
    title: "Capture and filter new enquiries",
    detail: "Leads from PPC and Meta Ads are collected and filtered using the firm's agreed practice-area, location, and routing criteria.",
  },
  {
    icon: Settings2,
    title: "Review and approve during initial rollout",
    detail: "In the first few days, attorneys review how leads are filtered and handled, then approve the qualification questions, message templates, follow-up timing, and escalation rules.",
  },
  {
    icon: MessageCircle,
    title: "Follow up through approved channels",
    detail: "Once the firm approves the workflow, configured automation can follow up with prospective clients by WhatsApp, SMS, and email; call handling is scoped separately with the firm.",
  },
  {
    icon: Bell,
    title: "Keep attorneys informed",
    detail: "Mobile notifications can share new-lead and follow-up status so attorneys and staff can monitor activity and step in when needed.",
  },
];

export default function ClevelandCodeslociTrialCard() {
  return (
    <section
      id="cleveland-intake-efficiency"
      aria-labelledby="cleveland-intake-heading"
      className="relative isolate overflow-hidden border-y border-blue-900/20 bg-gradient-to-br from-[#071c45] via-[#0b3478] to-[#082352] py-12 text-white sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(#93c5fd_1px,transparent_1px)] [background-size:22px_22px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div className="min-w-0 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-100">
              SearchPrex intake efficiency solution
            </span>

            <h2
              id="cleveland-intake-heading"
              className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              A more reliable first response for Cleveland law firm enquiries.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
              SearchPrex designs the intake-efficiency solution for solo attorneys and law firms serving Cleveland and Cuyahoga County, with Codesloci as the intake-technology partner and Mohsin Tech handling the AI-based call-operator system. It brings paid leads, approved follow-up automation, and attorney visibility into one firm-defined workflow.
            </p>

            <div className="mt-5 flex flex-wrap gap-2" aria-label="Cleveland and Cuyahoga County service-area examples">
              {SERVICE_AREAS.map((area) => (
                <span key={area} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  {area}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="#reality-check"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-extrabold text-blue-950 shadow-lg transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-900"
              >
                Discuss your intake workflow <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="flex items-center gap-2 text-sm font-medium text-blue-100">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Firm-approved rules, with attorney visibility throughout
              </p>
            </div>
          </div>

          <div className="w-full min-w-0 rounded-2xl border border-white/20 bg-white p-5 text-slate-950 shadow-xl sm:p-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-900">
              From paid lead to attorney-visible follow-up
            </p>
            <ol className="mt-5 space-y-4">
              {INTAKE_STEPS.map(({ icon: Icon, title, detail }, index) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-900">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-950">{index + 1}. {title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-5 grid gap-2 border-t border-slate-200 pt-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Solution strategy</p>
                <p className="mt-1 text-sm font-extrabold text-slate-900">SearchPrex</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Intake technology partner</p>
                <p className="mt-1 text-sm font-extrabold text-slate-900">Codesloci</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 sm:col-span-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">AI call-operator partner</p>
                <p className="mt-1 text-sm font-extrabold text-slate-900">Mohsin Tech</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Channels, integrations, consent language, call scripts, recording settings, and escalation rules are confirmed with the firm before activation. Automation follows the firm's approved workflow; it does not make legal decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
