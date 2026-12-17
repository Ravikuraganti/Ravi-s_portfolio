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
  Cell,
  ReferenceLine,
} from "recharts";
import {
  SUPERSTORE_DISCOUNT_DATA,
  SUPERSTORE_REGIONAL_DATA,
  SUPERSTORE_SQL_SNIPPET,
  SUPERSTORE_REGIONAL_SQL_SNIPPET,
} from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Copy,
  TrendingDown,
} from "lucide-react";

type SuperstoreView = "discount" | "regional";

export default function SuperstoreCaseStudy() {
  const [view, setView] = useState<SuperstoreView>("discount");
  const [showSql, setShowSql] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeSqlSnippet =
    view === "discount"
      ? SUPERSTORE_SQL_SNIPPET
      : SUPERSTORE_REGIONAL_SQL_SNIPPET;
  const activeSqlFilename =
    view === "discount"
      ? "discount_profitability_analysis.sql"
      : "regional_sales_profit_analysis.sql";

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleViewChange = (nextView: SuperstoreView) => {
    setView(nextView);
    setCopied(false);
  };

  const handleCopySql = async () => {
    const ok = await copyToClipboard(activeSqlSnippet);
    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article
      id="case-study-superstore"
      className="scroll-mt-24 rounded-2xl border border-white/10 bg-obsidian-900/85 p-6 shadow-card sm:p-8 lg:p-10"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-mono font-semibold uppercase tracking-wider text-accent-blue">
              Case Study 04
            </span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">
              Profitability &amp; Margin Leakage Diagnostics
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Superstore Profitability &amp; Discount Leakage Analysis
          </h3>
        </div>

        <p className="text-xs font-medium text-accent-blue">
          SQL (MySQL) · GROUP BY &amp; Subqueries · Profitability Analysis
        </p>
      </div>

      {/* Main Split Grid */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Interactive Chart Column */}
        <div className="flex flex-col space-y-6 lg:col-span-7">
          {/* View Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Diagnostic View
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={view === "discount"}
                onClick={() => handleViewChange("discount")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                  view === "discount"
                    ? "bg-accent-blue text-white"
                    : "bg-white/[0.04] text-slate-400 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                Discount vs. Margin
              </button>
              <button
                type="button"
                aria-pressed={view === "regional"}
                onClick={() => handleViewChange("regional")}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                  view === "regional"
                    ? "bg-accent-blue text-white"
                    : "bg-white/[0.04] text-slate-400 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                Regional Sales &amp; Profit
              </button>
            </div>
          </div>

          {/* Chart */}
          <div className="flex min-h-[300px] w-full flex-1 flex-col rounded-xl border border-white/[0.07] bg-obsidian-950/70 p-4">
            {view === "discount" ? (
              <>
                <div className="mb-3 flex flex-col gap-1.5 text-xs sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-medium text-slate-200">
                    Profit margin (%) by discount tier
                  </span>
                  <div className="flex items-center gap-4 whitespace-nowrap text-xs">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-2.5 w-2.5 rounded-sm bg-accent-green" />
                      Profitable
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" />
                      Margin loss
                    </span>
                  </div>
                </div>
                <div className="min-h-0 flex-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={SUPERSTORE_DISCOUNT_DATA}
                      margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="rgba(255,255,255,0.06)"
                      />
                      <XAxis
                        dataKey="tier"
                        tick={{ fill: "#94A3B8", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        width={44}
                        tick={{ fill: "#94A3B8", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        domain={[-40, 40]}
                        ticks={[-40, -20, 0, 20, 40]}
                        tickFormatter={(v) => `${v}%`}
                      />
                      <ReferenceLine
                        y={0}
                        stroke="rgba(148,163,184,0.3)"
                        strokeWidth={1}
                      />
                      <Tooltip
                        cursor={{ fill: "rgba(255,255,255,0.04)" }}
                        labelStyle={{ color: "#CBD5E1", marginBottom: 4 }}
                        labelFormatter={(l) => `Discount tier: ${l}`}
                        contentStyle={{
                          backgroundColor: "#0B111A",
                          border: "1px solid rgba(255,255,255,0.12)",
                          borderRadius: "10px",
                          color: "#F8FAFC",
                          fontSize: "12px",
                          padding: "10px 12px",
                        }}
                        itemStyle={{ color: "#F8FAFC" }}
                        formatter={(value: number) => [
                          `${value > 0 ? "+" : ""}${value}%`,
                          "Profit Margin",
                        ]}
                      />
                      <Bar
                        isAnimationActive={false}
                        dataKey="profitMargin"
                        radius={[5, 5, 5, 5]}
                        maxBarSize={40}
                      >
                        {SUPERSTORE_DISCOUNT_DATA.map((entry) => (
                          <Cell
                            key={entry.tier}
                            fill={
                              entry.profitMargin >= 0 ? "#34D399" : "#F43F5E"
                            }
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            ) : (
              <>
                <div className="mb-3 flex flex-col gap-1.5 text-xs sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-medium text-slate-200">
                    Regional sales vs. net profit ($K)
                  </span>
                  <div className="flex items-center gap-4 whitespace-nowrap text-xs">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-2.5 w-2.5 rounded-sm bg-accent-blue" />
                      Sales ($K)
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
                      data={SUPERSTORE_REGIONAL_DATA}
                      margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
                      barGap={8}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="rgba(255,255,255,0.06)"
                      />
                      <XAxis
                        dataKey="region"
                        tick={{ fill: "#94A3B8", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        width={52}
                        tick={{ fill: "#94A3B8", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        domain={[0, 800]}
                        ticks={[0, 200, 400, 600, 800]}
                        tickFormatter={(v) => `$${v}K`}
                      />
                      <Tooltip
                        cursor={{ fill: "rgba(255,255,255,0.04)" }}
                        labelStyle={{ color: "#CBD5E1", marginBottom: 4 }}
                        labelFormatter={(l) => `Region: ${l}`}
                        contentStyle={{
                          backgroundColor: "#0B111A",
                          border: "1px solid rgba(255,255,255,0.12)",
                          borderRadius: "10px",
                          color: "#F8FAFC",
                          fontSize: "12px",
                          padding: "10px 12px",
                        }}
                        itemStyle={{ color: "#F8FAFC" }}
                        formatter={(value: number, name: string) =>
                          name === "salesK"
                            ? [`$${value}K`, "Total Sales"]
                            : [`$${value}K`, "Net Profit"]
                        }
                      />
                      <Bar
                        isAnimationActive={false}
                        dataKey="salesK"
                        name="salesK"
                        fill="#3B82F6"
                        radius={[5, 5, 0, 0]}
                        maxBarSize={30}
                      />
                      <Bar
                        isAnimationActive={false}
                        dataKey="profitK"
                        name="profitK"
                        fill="#22D3EE"
                        radius={[5, 5, 0, 0]}
                        maxBarSize={30}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}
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
                ? `Hide ${view === "discount" ? "Discount" : "Regional"} MySQL Query`
                : `Inspect ${view === "discount" ? "Discount" : "Regional"} MySQL Query`}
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
                    {activeSqlFilename} · MySQL 8.0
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
                  <code>{activeSqlSnippet}</code>
                </pre>
              </div>
            )}
          </div>
        </div>

        {/* Right Narrative Column */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
          <div className="space-y-6">
            <div>
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <TrendingDown className="h-3.5 w-3.5 text-rose-400" />
                Problem Diagnosed
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Despite strong top-line revenue across core regions, net
                profitability lagged in specific territories. Used structured{" "}
                <strong className="font-semibold text-white">
                  MySQL queries
                </strong>{" "}
                to dissect sales, profit, and discount relationships across
                products and customer segments.
              </p>
            </div>

            <div className="border-l-2 border-rose-400 bg-rose-500/[0.05] py-3 pl-4 pr-3 rounded-r-lg">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
                <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                Root Cause Uncovered
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                Discounts above{" "}
                <strong className="font-semibold text-white">20%</strong>{" "}
                consistently tipped orders into negative margin, with the{" "}
                <strong className="font-semibold text-white">30%+</strong> tier
                driving concentrated losses across specific furniture and office
                supply SKUs.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Business Recommendations
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
                  <span>
                    Cap standard promotional discounts at{" "}
                    <strong className="font-semibold text-white">20%</strong>{" "}
                    and require manager approval for deeper markdowns.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
                  <span>
                    Audit and reprice chronically loss-making SKUs and
                    unprofitable customer accounts identified via SQL
                    aggregations.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
                  <span>
                    Reallocate regional promotion spend toward higher-margin
                    West &amp; East product mixes.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <p className="border-t border-white/[0.08] pt-4 text-xs text-slate-500">
            Interactive diagnostic readout modeling SQL-discovered discount
            erosion and regional margin variance.
          </p>
        </div>
      </div>
    </article>
  );
}
