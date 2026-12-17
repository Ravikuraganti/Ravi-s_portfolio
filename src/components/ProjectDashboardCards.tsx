import React from "react";
import { PROJECT_CARDS, type ProjectSummaryCard } from "@/data/portfolio";
import { ArrowRight } from "lucide-react";

function MiniDashboardPreview({ id }: { id: string }) {
  if (id === "ecommerce") {
    return (
      <div className="flex h-44 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070C14] p-2.5 text-[10px]">
        <div className="mr-2.5 flex w-6 shrink-0 flex-col items-center gap-2 rounded-lg bg-white/[0.03] py-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-accent-blue" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="truncate font-medium text-slate-200">
              E-Commerce Sales Overview
            </span>
            <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[9px] text-accent-cyan">
              Power BI
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
              <p className="font-bold text-white tabular-nums">$1.25M</p>
              <p className="truncate text-[9px] text-slate-400">Revenue</p>
            </div>
            <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
              <p className="font-bold text-accent-cyan tabular-nums">5,816</p>
              <p className="truncate text-[9px] text-slate-400">Orders</p>
            </div>
            <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
              <p className="font-bold text-white tabular-nums">$214.5</p>
              <p className="truncate text-[9px] text-slate-400">AOV</p>
            </div>
          </div>

          <div className="grid grid-cols-12 items-end gap-2 pt-1">
            <div className="col-span-7 rounded-md border border-white/[0.05] bg-obsidian-900/60 p-1.5">
              <svg viewBox="0 0 120 38" className="h-9 w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="ecGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="14" x2="120" y2="14" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <line x1="0" y1="26" x2="120" y2="26" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <path
                  d="M4 29 L28 24 L52 20 L76 14 L100 11 L116 7 L116 36 L4 36 Z"
                  fill="url(#ecGrad)"
                />
                <path
                  d="M4 29 L28 24 L52 20 L76 14 L100 11 L116 7"
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="col-span-5 rounded-md border border-white/[0.05] bg-obsidian-900/60 p-1.5">
              <svg viewBox="0 0 80 38" className="h-9 w-full" aria-hidden="true">
                <rect x="6" y="20" width="11" height="16" rx="2" fill="#1E3A8A" />
                <rect x="24" y="13" width="11" height="23" rx="2" fill="#3B82F6" />
                <rect x="42" y="7" width="11" height="29" rx="2" fill="#22D3EE" />
                <rect x="60" y="16" width="11" height="20" rx="2" fill="#2563EB" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "churn") {
    return (
      <div className="flex h-44 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070C14] p-2.5 text-[10px]">
        <div className="mr-2.5 flex w-6 shrink-0 flex-col items-center gap-2 rounded-lg bg-white/[0.03] py-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-accent-cyan" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="truncate font-medium text-slate-200">
              Churn &amp; Retention Monitor
            </span>
            <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 text-[9px] text-accent-cyan">
              Statistics
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
              <p className="font-bold text-rose-400 tabular-nums">41.4%</p>
              <p className="truncate text-[9px] text-slate-400">Churn</p>
            </div>
            <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
              <p className="font-bold text-accent-green tabular-nums">58.6%</p>
              <p className="truncate text-[9px] text-slate-400">Retention</p>
            </div>
            <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
              <p className="font-bold text-accent-cyan tabular-nums">16.1 mo</p>
              <p className="truncate text-[9px] text-slate-400">Avg Tenure</p>
            </div>
          </div>

          <div className="grid grid-cols-12 items-center gap-2 pt-1">
            <div className="col-span-8 rounded-md border border-white/[0.05] bg-obsidian-900/60 p-1.5">
              <svg viewBox="0 0 130 38" className="h-9 w-full" aria-hidden="true">
                <rect x="8" y="8" width="14" height="28" rx="2" fill="#34D399" />
                <rect x="32" y="13" width="14" height="23" rx="2" fill="#22D3EE" />
                <rect x="56" y="19" width="14" height="17" rx="2" fill="#3B82F6" />
                <rect x="80" y="24" width="14" height="12" rx="2" fill="#2563EB" />
                <rect x="104" y="28" width="14" height="8" rx="2" fill="#1E3A8A" />
              </svg>
            </div>
            <div className="col-span-4 flex items-center justify-center rounded-md border border-white/[0.05] bg-obsidian-900/60 p-1.5">
              <svg viewBox="0 0 38 38" className="h-9 w-9" aria-hidden="true">
                <circle cx="19" cy="19" r="13" stroke="#1E293B" strokeWidth="5.5" fill="none" />
                <circle
                  cx="19"
                  cy="19"
                  r="13"
                  stroke="#34D399"
                  strokeWidth="5.5"
                  fill="none"
                  strokeDasharray="56 82"
                  transform="rotate(-90 19 19)"
                />
                <circle
                  cx="19"
                  cy="19"
                  r="13"
                  stroke="#22D3EE"
                  strokeWidth="5.5"
                  fill="none"
                  strokeDasharray="16 82"
                  strokeDashoffset="-56"
                  transform="rotate(-90 19 19)"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "bike-sales") {
    return (
      <div className="flex h-44 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070C14] p-2.5 text-[10px]">
        <div className="mr-2.5 flex w-6 shrink-0 flex-col items-center gap-2 rounded-lg bg-white/[0.03] py-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-accent-blue" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="truncate font-medium text-slate-200">
              Customer Cohort Conversion
            </span>
            <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[9px] text-accent-cyan">
              All Regions
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
              <p className="font-bold text-white tabular-nums">48.1%</p>
              <p className="truncate text-[9px] text-slate-400">Conversion</p>
            </div>
            <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
              <p className="font-bold text-accent-cyan tabular-nums">30–44</p>
              <p className="truncate text-[9px] text-slate-400">57% Peak</p>
            </div>
            <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
              <p className="font-bold text-white tabular-nums">$62.4K</p>
              <p className="truncate text-[9px] text-slate-400">Avg Income</p>
            </div>
          </div>

          <div className="grid grid-cols-12 items-end gap-2 pt-1">
            <div className="col-span-7 rounded-md border border-white/[0.05] bg-obsidian-900/60 p-1.5">
              <svg viewBox="0 0 120 38" className="h-9 w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="p1Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="12" x2="120" y2="12" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <line x1="0" y1="25" x2="120" y2="25" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <path
                  d="M4 28 L34 18 L64 10 L92 16 L116 7 L116 36 L4 36 Z"
                  fill="url(#p1Grad)"
                />
                <path
                  d="M4 28 L34 18 L64 10 L92 16 L116 7"
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="col-span-5 rounded-md border border-white/[0.05] bg-obsidian-900/60 p-1.5">
              <svg viewBox="0 0 80 38" className="h-9 w-full" aria-hidden="true">
                <rect x="6" y="18" width="11" height="18" rx="2" fill="#1D4ED8" />
                <rect x="24" y="6" width="11" height="30" rx="2" fill="#22D3EE" />
                <rect x="42" y="11" width="11" height="25" rx="2" fill="#3B82F6" />
                <rect x="60" y="23" width="11" height="13" rx="2" fill="#1E3A8A" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-44 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070C14] p-2.5 text-[10px]">
      <div className="mr-2.5 flex w-6 shrink-0 flex-col items-center gap-2 rounded-lg bg-white/[0.03] py-2">
        <span className="h-2.5 w-2.5 rounded-sm bg-accent-cyan" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="truncate font-medium text-slate-200">
            Margin &amp; Discount Leakage
          </span>
          <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 text-[9px] text-accent-cyan">
            MySQL
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
            <p className="font-bold text-accent-green tabular-nums">+28.4%</p>
            <p className="truncate text-[9px] text-slate-400">0% Tier</p>
          </div>
          <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
            <p className="font-bold text-white tabular-nums">≤ 20%</p>
            <p className="truncate text-[9px] text-slate-400">Safe Cap</p>
          </div>
          <div className="rounded-md border border-white/[0.06] bg-obsidian-900/90 px-2 py-1.5">
            <p className="font-bold text-rose-400 tabular-nums">-34.5%</p>
            <p className="truncate text-[9px] text-slate-400">40%+ Loss</p>
          </div>
        </div>

        <div className="grid grid-cols-12 items-center gap-2 pt-1">
          <div className="col-span-8 rounded-md border border-white/[0.05] bg-obsidian-900/60 p-1.5">
            <svg viewBox="0 0 130 38" className="h-9 w-full" aria-hidden="true">
              <line x1="0" y1="20" x2="130" y2="20" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
              <rect x="8" y="4" width="14" height="16" rx="2" fill="#34D399" />
              <rect x="32" y="10" width="14" height="10" rx="2" fill="#22D3EE" />
              <rect x="56" y="13" width="14" height="7" rx="2" fill="#3B82F6" />
              <rect x="80" y="20" width="14" height="7" rx="2" fill="#FB7185" />
              <rect x="104" y="20" width="14" height="16" rx="2" fill="#F43F5E" />
            </svg>
          </div>
          <div className="col-span-4 flex items-center justify-center rounded-md border border-white/[0.05] bg-obsidian-900/60 p-1.5">
            <svg viewBox="0 0 38 38" className="h-9 w-9" aria-hidden="true">
              <circle cx="19" cy="19" r="13" stroke="#1E293B" strokeWidth="5.5" fill="none" />
              <circle
                cx="19"
                cy="19"
                r="13"
                stroke="#22D3EE"
                strokeWidth="5.5"
                fill="none"
                strokeDasharray="48 82"
                transform="rotate(-90 19 19)"
              />
              <circle
                cx="19"
                cy="19"
                r="13"
                stroke="#3B82F6"
                strokeWidth="5.5"
                fill="none"
                strokeDasharray="24 82"
                strokeDashoffset="-48"
                transform="rotate(-90 19 19)"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectDashboardCards() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {PROJECT_CARDS.map((card: ProjectSummaryCard) => (
        <a
          key={card.id}
          href={card.targetHref}
          className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-obsidian-900/90 p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/35 hover:shadow-card-hover sm:p-6"
        >
          <div>
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-accent-cyan">
                {card.number}
              </span>
              <span className="text-xs text-slate-400">{card.category}</span>
            </div>

            <div className="overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.015]">
              <MiniDashboardPreview id={card.id} />
            </div>

            <div className="mt-5 flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-semibold leading-snug text-white group-hover:text-cyan-100">
                {card.title}
              </h3>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-accent-cyan transition-transform duration-300 group-hover:translate-x-1" />
            </div>

            <p className="mt-1.5 text-xs font-medium text-accent-blue">
              {card.tech}
            </p>

            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              {card.description}
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}
