"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ECOMMERCE_CATEGORY_DATA,
  ECOMMERCE_GITHUB_URL,
  ECOMMERCE_KPIS,
  ECOMMERCE_MONTHLY_DATA,
  ECOMMERCE_REGION_DATA,
  ECOMMERCE_SQL_SNIPPET,
} from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Copy,
  Database,
  Layers,
} from "lucide-react";

type EcommerceView = "monthly" | "category" | "regional";

export default function EcommerceCaseStudy() {
  const [view, setView] = useState<EcommerceView>("category");
  const [showSql, setShowSql] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopySql = async () => {
    const ok = await copyToClipboard(ECOMMERCE_SQL_SNIPPET);
    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article
      id="case-study-ecommerce"
      className="scroll-mt-24 rounded-2xl border border-white/10 bg-obsidian-900/85 p-6 shadow-card sm:p-8 lg:p-10"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-mono font-semibold uppercase tracking-wider text-accent-cyan">
              Case Study 01
            </span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">
              Sales &amp; Customer BI (Synthetic Demo Data)
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            E-Commerce Sales &amp; Customer Analytics Dashboard
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <p className="text-xs font-medium text-accent-blue">
            SQL · Python · Pandas · Power BI · Excel
          </p>
          <a
            href={ECOMMERCE_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-cyan-400/40 hover:bg-white/[0.08]"
          >
            Code &amp; Excel
            <ArrowUpRight className="h-3.5 w-3.5 text-accent-cyan" />
          </a>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Narrative */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
          <div className="space-y-6">
            <div>
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Database className="h-3.5 w-3.5 text-accent-blue" />
                SQL &amp; Python/Pandas Pipeline
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Star-schema pipeline across{" "}
                <strong className="font-semibold text-white">2,400</strong>{" "}
                customers,{" "}
                <strong className="font-semibold text-white">36</strong> SKUs,
                and{" "}
                <strong className="font-semibold text-white">5,816</strong>{" "}
                completed orders (10,345 line items)—verified in SQLite/MySQL
                and exported to Excel + Power BI DAX measures.
              </p>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Layers className="h-3.5 w-3.5 text-accent-cyan" />
                Executive KPI Coverage
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Tracks revenue, orders, gross profit, margin %, AOV, repeat
                customer rate ({ECOMMERCE_KPIS.repeatRate}), monthly seasonality,
                regional mix, and customer segment behavior.
              </p>
            </div>

            <div className="rounded-r-lg border-l-2 border-rose-400 bg-rose-500/[0.05] py-3 pl-4 pr-3">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
                <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                Low-Margin Category Flagged
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                <strong className="font-semibold text-white">
                  Office Supplies
                </strong>{" "}
                generates $211.3K in revenue yet only{" "}
                <strong className="font-semibold text-white">
                  $4.1K profit (1.9% margin)
                </strong>{" "}
                due to a 19.4% average discount—over 3× other categories.
              </p>
            </div>
          </div>

          <ul className="space-y-2.5 border-t border-white/[0.08] pt-5 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
              <span>
                Apparel delivers the strongest margin at{" "}
                <strong className="text-white">45.0%</strong> ($110.0K profit);
                Electronics leads total profit ($154.6K).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
              <span>
                Small Business accounts post the highest AOV ($222.91 vs.
                $211.08 Consumer).
              </span>
            </li>
          </ul>
        </div>

        {/* Right Interactive Dashboard View */}
        <div className="flex flex-col space-y-6 lg:col-span-7">
          {/* View Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Interactive View
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "category", label: "By Category" },
                  { id: "monthly", label: "Monthly Trend" },
                  { id: "regional", label: "By Region" },
                ] as { id: EcommerceView; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={view === tab.id}
                  onClick={() => setView(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    view === tab.id
                      ? "bg-accent-blue text-white"
                      : "bg-white/[0.04] text-slate-400 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Real Computed KPI Strip */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-slate-400">Revenue</p>
              <p className="mt-1 font-display text-xl font-bold text-white tabular-nums">
                {ECOMMERCE_KPIS.totalRevenue}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Profit</p>
              <p className="mt-1 font-display text-xl font-bold text-accent-cyan tabular-nums">
                {ECOMMERCE_KPIS.totalProfit}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Margin</p>
              <p className="mt-1 font-display text-xl font-bold text-accent-green tabular-nums">
                {ECOMMERCE_KPIS.profitMargin}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">AOV</p>
              <p className="mt-1 font-display text-xl font-bold text-accent-blue tabular-nums">
                {ECOMMERCE_KPIS.aov}
              </p>
            </div>
          </div>

          {/* Chart */}
          <div className="flex h-[280px] w-full flex-col rounded-xl border border-white/[0.07] bg-obsidian-950/70 p-4">
            <div className="mb-3 flex flex-col gap-1.5 text-xs sm:flex-row sm:items-center sm:justify-between">
              <span className="font-medium text-slate-200">
                {view === "category"
                  ? "Revenue ($K) vs. Profit ($K) by category"
                  : view === "monthly"
                    ? "Monthly revenue ($K) & profit ($K) — 2025"
                    : "Regional revenue ($K) vs. profit ($K)"}
              </span>
              <div className="flex items-center gap-4 whitespace-nowrap text-xs">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-sm bg-accent-blue" />
                  Revenue ($K)
                </span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-sm bg-accent-cyan" />
                  Profit ($K)
                </span>
              </div>
            </div>

            <div className="min-h-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={
                    view === "category"
                      ? ECOMMERCE_CATEGORY_DATA
                      : view === "monthly"
                        ? ECOMMERCE_MONTHLY_DATA
                        : ECOMMERCE_REGION_DATA
                  }
                  margin={{ top: 8, right: 4, left: 0, bottom: 0 }}
                  barGap={view === "monthly" ? 2 : 8}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="rgba(255,255,255,0.06)"
                  />
                  <XAxis
                    dataKey={
                      view === "category"
                        ? "category"
                        : view === "monthly"
                          ? "month"
                          : "region"
                    }
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    width={50}
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${v}K`}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                    contentStyle={{
                      backgroundColor: "#0B111A",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: "10px",
                      color: "#F8FAFC",
                      fontSize: "12px",
                      padding: "10px 12px",
                    }}
                    itemStyle={{ color: "#F8FAFC", padding: "2px 0" }}
                    formatter={(value: number, name: string) =>
                      name === "revenueK"
                        ? [`$${value}K`, "Revenue"]
                        : [`$${value}K`, "Profit"]
                    }
                  />
                  <Bar
                    isAnimationActive={false}
                    dataKey="revenueK"
                    name="revenueK"
                    fill="#3B82F6"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  />
                  <Bar
                    isAnimationActive={false}
                    dataKey="profitK"
                    name="profitK"
                    fill="#22D3EE"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={28}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* SQL Drawer */}
          <div>
            <button
              type="button"
              aria-expanded={showSql}
              onClick={() => setShowSql((prev) => !prev)}
              className="group inline-flex items-center gap-2 text-xs font-semibold text-accent-blue transition-colors hover:text-accent-cyan"
            >
              <Code2 className="h-4 w-4" />
              {showSql
                ? "Hide Category Margin SQL Query"
                : "Inspect Category Margin SQL Query"}
              <ChevronRight
                className={`h-3.5 w-3.5 transition-transform ${
                  showSql ? "rotate-90" : "group-hover:translate-x-0.5"
                }`}
              />
            </button>

            {showSql && (
              <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-obsidian-950">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2">
                  <span className="font-mono text-[11px] text-slate-400">
                    analysis_queries.sql · Verified in SQLite / MySQL 8.0
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySql}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-accent-green" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy SQL
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-cyan-200">
                  <code>{ECOMMERCE_SQL_SNIPPET}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
