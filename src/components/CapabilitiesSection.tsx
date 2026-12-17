import React from "react";
import { SKILLS_CATEGORIES, STRENGTHS } from "@/data/portfolio";
import {
  BarChart4,
  BriefcaseBusiness,
  Check,
  Database,
  FileSpreadsheet,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  sql: Database,
  bi: BarChart4,
  excel: FileSpreadsheet,
  ops: BriefcaseBusiness,
};

export default function CapabilitiesSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-white/[0.08] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-cyan">
            Skills &amp; Tooling
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Technical Analytics Stack
          </h2>
          <p className="text-base leading-relaxed text-slate-400 sm:text-[17px]">
            Practical querying, dashboard modeling, and spreadsheet analytics
            backed by commercial reporting discipline.
          </p>
        </div>

        {/* 4 Clean Enterprise Capability Panels */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILLS_CATEGORIES.map((item) => {
            const Icon = ICON_MAP[item.id] || Database;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-obsidian-900/80 p-6 transition-colors duration-300 hover:border-white/20 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-accent-cyan">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-medium text-accent-blue">
                      {item.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-slate-400">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    {item.primaryTool}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
                  {item.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2 text-xs font-medium text-slate-300"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-accent-green" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Subtle Core Strengths Strip */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Core Working Strengths
          </p>
          <p className="text-sm font-medium text-slate-300">
            {STRENGTHS.join("  ·  ")}
          </p>
        </div>
      </div>
    </section>
  );
}
