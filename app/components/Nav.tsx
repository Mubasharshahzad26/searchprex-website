"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/Logo";

type DropItem = { href: string; label: string; badge?: string };
type DropGroup = { title?: string; href?: string; items: DropItem[] };
type NavLink = {
  href: string;
  label: string;
  groups?: DropGroup[];
  wide?: boolean;
  align?: "left" | "right";
};

/**
 * IMPORTANT: har href deploy se pehle verify karo (200 status).
 * Jo page exist nahi karta, uska link hata do. Nav mein 404 = crawl waste.
 */
const navLinks: NavLink[] = [
  {
    href: "/services",
    label: "Services",
    wide: true,
    groups: [
      {
        title: "Law Firm SEO",
        href: "/services/law-firm-seo",
        items: [
          { href: "/services/law-firm-seo/personal-injury", label: "Personal Injury SEO" },
          { href: "/services/law-firm-seo/family-law", label: "Family Law SEO" },
          { href: "/services/law-firm-seo/criminal-defense", label: "Criminal Defense SEO" },
          { href: "/services/law-firm-seo/estate-planning", label: "Estate Planning SEO" },
          { href: "/services/law-firm-seo/mass-torts", label: "Mass Tort SEO" },
          { href: "/services/law-firm-seo/google-business-profile-for-lawyers", label: "GBP for Lawyers" },
        ],
      },
      {
        title: "More Services",
        items: [
          { href: "/services/ecommerce-seo", label: "Ecommerce SEO" },
          { href: "/services/local-seo", label: "Local SEO" },
          { href: "/services/technical-seo", label: "Technical SEO" },
          { href: "/services", label: "All Services →" },
        ],
      },
    ],
  },
  {
    href: "/locations",
    label: "Locations",
    groups: [
      {
        title: "Law Firm SEO by City",
        items: [
          { href: "/locations/ohio/cleveland", label: "Cleveland, OH" },
          { href: "/locations/michigan/detroit", label: "Detroit, MI" },
          { href: "/locations/texas/sugar-land", label: "Sugar Land, TX" },
          { href: "/locations/texas/katy", label: "Katy, TX" },
          { href: "/locations", label: "All Locations →" },
        ],
      },
    ],
  },
  {
    href: "/case-studies",
    label: "Case Studies",
    groups: [
      {
        items: [
          { href: "/case-studies/smk-store", label: "SMK Store (Ecommerce)" },
          { href: "/case-studies/michigan-outdoor-sports", label: "Michigan Outdoor Sports" },
          { href: "/case-studies/remit-choice", label: "Remit Choice" },
          { href: "/case-studies", label: "All Case Studies →" },
        ],
      },
    ],
  },
  {
    href: "/resources",
    label: "Resources",
    groups: [
      {
        items: [
          { href: "/resources/news", label: "SEO News" },
          { href: "/blog", label: "Blog" },
          { href: "/resources", label: "All Resources →" },
        ],
      },
    ],
  },
  {
    href: "/tools",
    label: "Free Tools",
    align: "right",
    groups: [
      {
        items: [
          { href: "/intake-assistant", label: "AI Intake Assistant", badge: "New" },
          { href: "/case-calculator", label: "Lost Case Calculator" },
          { href: "/law-firm-scorecard", label: "Law Firm Scorecard" },
          { href: "/ai-search", label: "AI Search Visibility" }, // label tabhi rakho jab ye wahi tool ho
          { href: "/content-generator", label: "AI Content Suite" },
          { href: "/tools/keyword-research", label: "AI Keyword Research" },
          { href: "/tools", label: "All Tools →" },
        ],
      },
    ],
  },
  {
    href: "/about",
    label: "About",
    align: "right",
    groups: [
      {
        items: [
          { href: "/about", label: "About SearchPrex" },
          { href: "/experts", label: "Meet the Founder" },
          { href: "/why-us", label: "Why SearchPrex" },
        ],
      },
    ],
  },
];

const NICHESEO_URL =
  "https://nicheseopro.com/?utm_source=searchprex&utm_medium=website&utm_campaign=nav";

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-full border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-neutral-900">
    {children}
  </span>
);

export default function Nav() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobile, setOpenMobile] = useState<string | null>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  // scroll state (passive + initial check)
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // route change par mobile menu band
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenMobile(null);
  }, [pathname]);

  // mobile menu open ho to body scroll lock
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" aria-label="SearchPrex home" className="flex-shrink-0">
            <Logo size="md" variant="dark" />
          </Link>

          {/* Desktop links — dropdowns hamesha DOM mein, CSS se show/hide */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.label} className="group relative">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-neutral-950 ${
                      active ? "text-neutral-950" : "text-[#374151]"
                    }`}
                  >
                    {link.label}
                    {link.groups && (
                      <ChevronDown className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                    )}
                  </Link>

                  {link.groups && (
                    <div
                      className={`invisible absolute top-full z-50 translate-y-1 pt-2 opacity-0 transition-all duration-200
                        group-hover:visible group-hover:translate-y-0 group-hover:opacity-100
                        group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100
                        ${link.align === "right" ? "right-0" : "left-0"}
                        ${link.wide ? "w-[540px]" : "w-60"}`}
                    >
                      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
                        <div className={`grid gap-4 ${link.wide ? "grid-cols-2" : "grid-cols-1"}`}>
                          {link.groups.map((group, gi) => (
                            <div key={gi}>
                              {group.title &&
                                (group.href ? (
                                  <Link
                                    href={group.href}
                                    className="mb-1 block px-3 py-1 text-xs font-bold uppercase tracking-wide text-neutral-900 hover:text-neutral-600"
                                  >
                                    {group.title} →
                                  </Link>
                                ) : (
                                  <p className="mb-1 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-400">
                                    {group.title}
                                  </p>
                                ))}
                              {group.items.map((item) => (
                                <Link
                                  key={item.href + item.label}
                                  href={item.href}
                                  className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm text-[#374151] transition-colors hover:bg-slate-50 hover:text-neutral-950"
                                >
                                  <span>{item.label}</span>
                                  {item.badge && <Badge>{item.badge}</Badge>}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Desktop right */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/login"
              className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:text-neutral-950 xl:inline-block"
            >
              Log in
            </Link>

            <a
              href={NICHESEO_URL}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-neutral-950 transition-all hover:border-neutral-900 hover:bg-slate-50"
            >
              Try NicheSEO Pro
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                <path d="M2 9L9 2M9 2H4M9 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            <Link
              href="/free-audit"
              className="flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all hover:-translate-y-px hover:bg-neutral-800"
            >
              Get Free Audit
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                <path d="M2 6.5h9M8 3l3.5 3.5L8 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="rounded-lg p-2 text-[#374151] transition-colors hover:bg-slate-50 lg:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu — accordion */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-white shadow-lg lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="max-h-[calc(100vh-5rem)] space-y-1 overflow-y-auto px-4 pb-6 pt-3"
            >
              {navLinks.map((link) => {
                const open = openMobile === link.label;
                return (
                  <div key={link.label}>
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        className="flex-1 rounded-lg px-3 py-2.5 text-base font-medium text-[#374151] transition-colors hover:bg-slate-50 hover:text-neutral-950"
                      >
                        {link.label}
                      </Link>
                      {link.groups && (
                        <button
                          onClick={() => setOpenMobile(open ? null : link.label)}
                          aria-label={`Toggle ${link.label} menu`}
                          aria-expanded={open}
                          className="rounded-lg p-3 text-slate-500 hover:bg-slate-50"
                        >
                          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
                        </button>
                      )}
                    </div>

                    {open && link.groups && (
                      <div className="ml-4 mt-1 space-y-3 border-l border-slate-200 pl-3">
                        {link.groups.map((group, gi) => (
                          <div key={gi}>
                            {group.title && (
                              <p className="py-1 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                                {group.title}
                              </p>
                            )}
                            {group.items.map((item) => (
                              <Link
                                key={item.href + item.label}
                                href={item.href}
                                className="flex items-center gap-2 py-1.5 text-sm text-slate-600 hover:text-neutral-950"
                              >
                                {item.label}
                                {item.badge && <Badge>{item.badge}</Badge>}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="mt-4 flex flex-col gap-3 border-t border-slate-200 pt-4">
                <Link
                  href="/free-audit"
                  className="rounded-xl bg-neutral-900 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-neutral-800"
                >
                  Get Free Audit →
                </Link>
                <a
                  href={NICHESEO_URL}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-slate-50"
                >
                  Try NicheSEO Pro ↗
                </a>
                <Link
                  href="/login"
                  className="py-1 text-center text-sm font-medium text-slate-500 hover:text-neutral-950"
                >
                  Log in
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
