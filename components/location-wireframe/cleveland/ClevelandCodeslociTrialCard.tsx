import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PhoneCall, Route, UserRoundCheck } from "lucide-react";

const SERVICE_AREAS = ["Cleveland", "Lakewood", "Parma", "Euclid", "Beachwood", "Shaker Heights", "Westlake"];

const INTAKE_STEPS = [
  {
    icon: PhoneCall,
    title: "A prospective client calls",
    detail: "The firm's existing phone and intake process stays at the center of the workflow.",
  },
  {
    icon: UserRoundCheck,
    title: "An AI operator responds",
    detail: "The call-handling flow can be scoped around the firm's agreed questions and routing rules.",
  },
  {
    icon: Route,
    title: "The firm reviews the enquiry",
    detail: "Information is routed to the firm's team for follow-up under its own intake and supervision process.",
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
              SearchPrex offers intake-efficiency planning for solo attorneys and small firms serving Cleveland and Cuyahoga County. Our delivery partner, Mohsin Tech, handles the AI-based call-operator system, which can be scoped around each firm's initial-response and enquiry-routing workflow.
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
                Scoped for the firm's services, hours, and routing needs
              </p>
            </div>
          </div>

          <div className="w-full min-w-0 rounded-2xl border border-white/20 bg-white p-5 text-slate-950 shadow-xl sm:p-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-blue-900">
              How the intake workflow is planned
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
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">AI call-operator delivery</p>
                <p className="mt-1 text-sm font-extrabold text-slate-900">Mohsin Tech</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Call scripts, consent, recording, and escalation rules should be reviewed with the firm before setup.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
