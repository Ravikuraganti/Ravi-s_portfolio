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
} from "recharts";
import {
  CHURN_CONTRACT_DATA,
  CHURN_GITHUB_URL,
  CHURN_KPIS,
  CHURN_PAYMENT_DATA,
  CHURN_SQL_SNIPPET,
  CHURN_STATS_SUMMARY,
  CHURN_TENURE_DATA,
} from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Copy,
  TrendingDown,
} from "lucide-react";

type ChurnView = "tenure" | "contract" | "payment";

export default function ChurnCaseStudy() {
  const [view, setView] = useState<ChurnView>("tenure");
  const [showSql, setShowSql] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopySql = async () => {
    const ok = await copyToClipboard(CHURN_SQL_SNIPPET);
    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    }
  };

  const chartData =
    view === "tenure"
      ? CHURN_TENURE_DATA
      : view === "contract"
        ? CHURN_CONTRACT_DATA
        : CHURN_PAYMENT_DATA;
  const xKey =
    view === "tenure" ? "band" : view === "contract" ? "name" : "method";

  return (
    <article
      id="case-study-churn"
      className="scroll-mt-24 rounded-2xl border border-white/10 bg-obsidian-900/85 p-6 shadow-card sm:p-8 lg:p-10"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-mono font-semibold uppercase tracking-wider text-accent-blue">
              Case Study 02
            </span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">
              Retention &amp; Statistics (Synthetic Demo Data)
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Customer Churn &amp; Retention Analytics
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <p className="text-xs font-medium text-accent-blue">
            SQL · Python · Pandas · Power BI · Statistics
          </p>
          <a
            href={CHURN_GITHUB_URL}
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
        {/* Left Interactive Chart Column */}
        <div className="flex flex-col space-y-6 lg:col-span-7">
          {/* View Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Churn Segment View
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "tenure", label: "By Tenure" },
                  { id: "contract", label: "By Contract" },
                  { id: "payment", label: "By Payment" },
                ] as { id: ChurnView; label: string }[]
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

          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-slate-400">Churn Rate</p>
              <p className="mt-1 font-display text-xl font-bold text-rose-400 tabular-nums">
                {CHURN_KPIS.churnRate}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Retention</p>
              <p className="mt-1 font-display text-xl font-bold text-accent-green tabular-nums">
                {CHURN_KPIS.retentionRate}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Avg Tenure</p>
              <p className="mt-1 font-display text-xl font-bold text-white tabular-nums">
                {CHURN_KPIS.avgTenure}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Churned MRR</p>
              <p className="mt-1 font-display text-xl font-bold text-accent-cyan tabular-nums">
                {CHURN_KPIS.churnedMrr}
              </p>
            </div>
          </div>

          {/* Chart */}
          <div className="flex h-[280px] w-full flex-col rounded-xl border border-white/[0.07] bg-obsidian-950/70 p-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-200">
                {view === "tenure"
                  ? "Churn rate (%) by customer tenure cohort"
                  : view === "contract"
                    ? "Churn rate (%) by contract commitment"
                    : "Churn rate (%) by payment method"}
              </span>
              <span className="hidden text-slate-400 sm:inline">
                n = {CHURN_KPIS.totalCustomers}
              </span>
            </div>

            <div className="min-h-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="rgba(255,255,255,0.06)"
                  />
                  <XAxis
                    dataKey={xKey}
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    width={42}
                    domain={[0, 80]}
                    ticks={[0, 20, 40, 60, 80]}
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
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
                    itemStyle={{ color: "#F8FAFC" }}
                    formatter={(value: number) => [`${value}%`, "Churn Rate"]}
                  />
                  <Bar
                    isAnimationActive={false}
                    dataKey="churnRatePct"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={42}
                  >
                    {chartData.map((entry, idx) => (
                      <Cell
                        key={idx}
                        fill={
                          entry.churnRatePct >= 50
                            ? "#F43F5E"
                            : entry.churnRatePct >= 35
                              ? "#3B82F6"
                              : "#34D399"
                        }
                      />
                    ))}
                  </Bar>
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
                ? "Hide Tenure Cohort SQL Query"
                : "Inspect Tenure Cohort SQL Query"}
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
                  <code>{CHURN_SQL_SNIPPET}</code>
                </pre>
              </div>
            )}
          </div>
        </div>

        {/* Right Narrative & Statistical Tests */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
          <div className="space-y-6">
            <div>
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <TrendingDown className="h-3.5 w-3.5 text-rose-400" />
                High-Risk Drivers Isolated
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Early-tenure (<strong className="text-white">0–3 mo</strong>,
                71.8% churn),{" "}
                <strong className="text-white">Month-to-Month</strong> plans
                (58.4% vs. 15.1% Annual), and{" "}
                <strong className="text-white">Manual Invoice</strong> billing
                (57.8%) drive disproportionate churn risk.
              </p>
            </div>

            {/* Verified Hypothesis Test Summary */}
            <div className="rounded-xl border border-white/[0.08] bg-obsidian-950/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                Statistical Significance (p &lt; 0.05)
              </p>
              <div className="mt-3 divide-y divide-white/[0.06] text-xs">
                {CHURN_STATS_SUMMARY.map((row) => (
                  <div
                    key={row.driver}
                    className="flex items-center justify-between gap-2 py-2"
                  >
                    <div>
                      <p className="font-medium text-slate-200">{row.driver}</p>
                      <p className="text-[11px] text-slate-500">{row.test}</p>
                    </div>
                    <div className="text-right font-mono tabular-nums">
                      <p className="text-white">{row.stat}</p>
                      <p className="text-[11px] text-accent-green">
                        p {row.pValue}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
                <span>
                  Target 90-day onboarding support to cut early-tenure drop-off.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
                <span>
                  Migrate Manual Invoice &amp; Month-to-Month cohorts toward
                  Auto-Pay / Annual plans.
                </span>
              </li>
            </ul>
          </div>

          <p className="border-t border-white/[0.08] pt-4 text-xs text-slate-500">
            Includes relational CSVs, DAX measures, SQL queries, Python tests,
            and formatted Excel summary workbook.
          </p>
        </div>
      </div>
    </article>
  );
}
