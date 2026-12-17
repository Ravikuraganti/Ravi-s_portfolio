import React from "react";
import { PROFILE, withBasePath } from "@/data/portfolio";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Database,
  GraduationCap,
  TrendingUp,
} from "lucide-react";

const PROOF_ICONS = [Database, Briefcase, GraduationCap, TrendingUp];

function SubtleAnalyticsBackdrop() {
  return (
    <svg
      viewBox="0 0 560 620"
      fill="none"
      className="pointer-events-none absolute -inset-x-10 -inset-y-8 h-[calc(100%+4rem)] w-[calc(100%+5rem)] select-none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="heroFaintGrid"
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 36 0 L 0 0 0 36"
            fill="none"
            stroke="rgba(148, 163, 184, 0.08)"
            strokeWidth="1"
          />
        </pattern>
        <radialGradient id="heroGridMask" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="heroFadeMask">
          <rect width="560" height="620" fill="url(#heroGridMask)" />
        </mask>
      </defs>

      <g mask="url(#heroFadeMask)">
        {/* Faint coordinate grid */}
        <rect width="560" height="620" fill="url(#heroFaintGrid)" />

        {/* Subtle analytical trend curve 1 (Blue) */}
        <path
          d="M 10 475 C 95 450, 165 375, 255 385 C 335 395, 420 295, 550 230"
          stroke="#3B82F6"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Subtle analytical trend curve 2 (Cyan) */}
        <path
          d="M 10 520 C 120 480, 195 415, 290 355 C 375 300, 445 190, 552 130"
          stroke="#22D3EE"
          strokeOpacity="0.24"
          strokeWidth="1.5"
        />

        {/* Tiny low-opacity data points around the frame perimeter */}
        <circle cx="44" cy="466" r="2.5" fill="#3B82F6" fillOpacity="0.32" />
        <circle cx="46" cy="507" r="2.5" fill="#22D3EE" fillOpacity="0.32" />
        <circle cx="516" cy="150" r="3" fill="#22D3EE" fillOpacity="0.38" />
        <circle cx="536" cy="139" r="2" fill="#3B82F6" fillOpacity="0.34" />
        <circle cx="514" cy="249" r="2.5" fill="#3B82F6" fillOpacity="0.3" />
        <circle cx="38" cy="156" r="2" fill="#22D3EE" fillOpacity="0.24" />
      </g>
    </svg>
  );
}

function PanelAnalyticsMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <rect x="3" y="13" width="4" height="8" rx="1.2" fill="#2563EB" />
      <rect x="10" y="8.5" width="4" height="12.5" rx="1.2" fill="#3B82F6" />
      <rect x="17" y="4" width="4" height="17" rx="1.2" fill="#22D3EE" />
    </svg>
  );
}

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          {/* 55% Left / 45% Right Desktop Split */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.22fr_1fr] lg:gap-12 xl:gap-16">
            {/* LEFT COLUMN (55%) */}
            <div className="animate-fade-up space-y-6">
              {/* Availability Badge (Green strictly on status dot) */}
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-white/10 bg-obsidian-900/80 px-3.5 py-1.5 text-xs font-medium leading-snug text-slate-200 sm:rounded-full">
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent-green" />
                <span>{PROFILE.availability}</span>
              </div>

              {/* Main Headline — Max 3 lines on desktop, selective blue/cyan on "Clear, Actionable" */}
              <h1 className="font-display text-[2.1rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[2.65rem] lg:text-[2.75rem] xl:text-[3.25rem]">
                Turning Business Data
                <br className="hidden sm:inline" /> into{" "}
                <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">
                  Clear, Actionable
                </span>{" "}
                <br className="hidden sm:inline" />
                Decisions.
              </h1>

              {/* Supporting Positioning Copy */}
              <p className="max-w-[580px] text-base leading-relaxed text-slate-400 sm:text-[17px]">
                {PROFILE.heroSummary}
              </p>

              {/* Primary & Secondary CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-white shadow-btn-blue transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500"
                >
                  View My Work
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={withBasePath(PROFILE.resumeFile)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.05]"
                >
                  Download Resume
                  <ArrowUpRight className="h-4 w-4 text-accent-cyan" />
                </a>
              </div>

              {/* Secondary Text Links */}
              <div className="flex flex-wrap items-center gap-6 pt-1 text-sm font-medium text-slate-300">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent-cyan" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  Contact
                  <ArrowRight className="h-3.5 w-3.5 text-accent-blue" />
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN (45%) — Large Circular Portrait Anchor + Subtle Atmosphere + ONE Analytics Panel */}
            <div className="animate-fade-up flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[400px] xl:max-w-[430px]">
                {/* Soft low-opacity blue/cyan ambient glow behind photo only */}
                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-500/[0.12] to-cyan-400/[0.10] blur-3xl"
                  aria-hidden="true"
                />

                {/* Ultra-faint background grid, trend lines, and tiny data points */}
                <SubtleAnalyticsBackdrop />

                {/* Subtle outer concentric ring */}
                <div
                  className="pointer-events-none absolute -inset-3 rounded-full border border-white/[0.06]"
                  aria-hidden="true"
                />

                {/* Circular gradient-bordered portrait frame */}
                <div className="group relative z-10 aspect-square w-full rounded-full bg-gradient-to-br from-blue-500/50 via-cyan-400/30 to-white/10 p-[2px] shadow-card">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-obsidian-900/90">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(PROFILE.portrait)}
                      alt={`${PROFILE.name} — ${PROFILE.title}`}
                      width={864}
                      height={1152}
                      className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />

                    {/* Subtle dark edge vignette inside circle */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-obsidian/55 via-transparent to-obsidian/10"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* ONE Subtle Analytics Element — Stacked below circle on mobile; tucked at lower-right rim on sm/desktop */}
                <div className="relative z-20 mt-6 flex items-center gap-3 rounded-xl border border-white/[0.12] bg-obsidian-900/95 px-4 py-3 shadow-card backdrop-blur-md sm:absolute sm:bottom-3 sm:-right-4 sm:mt-0 lg:bottom-4 lg:-right-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10">
                    <PanelAnalyticsMark />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-cyan">
                      Data Analyst
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-200">
                      SQL · Python · Power BI · Tableau · Excel
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HERO BOTTOM 4-COLUMN PROOF STRIP */}
      <section
        aria-label="Key Qualifications"
        className="border-y border-white/10 bg-obsidian-900/45"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.08]">
            {PROFILE.proofStrip.map((item, idx) => {
              const Icon = PROOF_ICONS[idx] || Database;
              return (
                <div
                  key={item.id}
                  className={`flex items-start gap-3.5 py-6 ${
                    idx > 0 ? "lg:pl-7" : ""
                  } ${idx < 3 ? "lg:pr-5" : ""}`}
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/[0.07] text-accent-cyan">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-white">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
