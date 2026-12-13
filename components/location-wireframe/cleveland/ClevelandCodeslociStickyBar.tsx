"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, ExternalLink, X, Zap } from "lucide-react";
import { CODESLOCI_DEMO_URL, CODESLOCI_SOLO_TRIAL_URL } from "@/lib/codesloci-offer";

const DISMISS_KEY = "spx_cleveland_codesloci_bar_dismissed";

export default function ClevelandCodeslociStickyBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) === "1") {
        setVisible(false);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore
    }
  };

  if (!visible) return null;

  return (
    <div className="relative z-40 bg-gradient-to-r from-neutral-950 via-slate-900 to-neutral-950 text-white border-b border-emerald-500/30 px-3 py-2.5 sm:px-6 shadow-md">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-emerald-300">
            <Zap className="w-3 h-3 text-emerald-400" />
            SearchPrex × Codesloci
          </span>
          <span className="text-xs font-medium text-slate-200 sm:text-sm">
            <strong className="font-bold text-white">Cleveland law firms:</strong> See how Codesloci AI operators can respond to prospective-client queries.
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <a
            href={CODESLOCI_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
          >
            Watch demo <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={CODESLOCI_SOLO_TRIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-neutral-950 px-3.5 py-1.5 text-xs font-bold transition-all shadow-sm"
          >
            <span>Start Free Trial</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss partner trial banner"
            className="rounded p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
