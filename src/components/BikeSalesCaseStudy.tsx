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
  BIKE_SALES_BY_REGION,
  BIKE_SALES_SQL_SNIPPET,
  type BikeRegion,
} from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Copy,
  Database,
  Layers,
  TrendingUp,
} from "lucide-react";

const REGIONS: BikeRegion[] = [
  "All Regions",
  "North America",
  "Europe",
  "Pacific",
];

export default function BikeSalesCaseStudy() {
  const [selectedRegion, setSelectedRegion] =
    useState<BikeRegion>("All Regions");
  const [showSql, setShowSql] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = BIKE_SALES_BY_REGION[selectedRegion];

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopySql = async () => {
    const ok = await copyToClipboard(BIKE_SALES_SQL_SNIPPET);
    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article
      id="case-study-bike"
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
              Customer Segmentation &amp; BI Dashboarding
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Bike Sales Customer &amp; Revenue Analytics
          </h3>
        </div>

        <p className="text-xs font-medium text-accent-blue">
          SQL (MySQL) · Excel · Tableau · Power BI
        </p>
      </div>

      {/* Main Split Grid */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Narrative */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
          <div className="space-y-6">
            <div>
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Database className="h-3.5 w-3.5 text-accent-blue" />
                Data Preparation &amp; Cleaning
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Eliminated duplicate customer records, resolved missing income
                and demographic values, and standardized categorical fields
                (marital status, education, region) across SQL and Excel before
                modeling.
              </p>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Layers className="h-3.5 w-3.5 text-accent-cyan" />
                BI Modeling &amp; Analysis
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Built interactive executive dashboards in both{" "}
                <strong className="font-semibold text-white">Tableau</strong>{" "}
                and{" "}
                <strong className="font-semibold text-white">Power BI</strong>{" "}
                with dynamic demographic filters to isolate age, income, and
                regional drivers behind bike purchases.
              </p>
            </div>

            <div className="border-l-2 border-accent-cyan bg-cyan-400/[0.04] py-3 pl-4 pr-3 rounded-r-lg">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                <TrendingUp className="h-3.5 w-3.5" />
                Key Finding ({selectedRegion})
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {current.keyFinding}
              </p>
            </div>
          </div>

          <ul className="space-y-2.5 border-t border-white/[0.08] pt-5 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
              <span>
                Standardized multi-region demographic fields for clean
                drill-down filtering.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
              <span>
                Delivered dual Tableau &amp; Power BI views tailored for
                marketing targeting.
              </span>
            </li>
          </ul>
        </div>

        {/* Right Interactive Dashboard View */}
        <div className="flex flex-col space-y-6 lg:col-span-7">
          {/* Region Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Interactive Region Filter
            </span>
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Filter Bike Sales chart by region"
            >
              {REGIONS.map((region) => {
                const active = selectedRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedRegion(region)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "bg-accent-blue text-white"
                        : "bg-white/[0.04] text-slate-400 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* KPI Summary Strip */}
          <div className="grid grid-cols-1 gap-4 min-[440px]:grid-cols-3">
            <div>
              <p className="text-xs text-slate-400">Conversion Rate</p>
              <p className="mt-1 font-display text-2xl font-bold text-accent-cyan tabular-nums">
                {current.overallConversion}
              </p>
              <p className="text-xs text-slate-500">all prospects</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Top Age Cohort</p>
              <p className="mt-1 whitespace-nowrap font-display text-2xl font-bold text-white tabular-nums">
                {current.topAgeSegment.split(" (")[0]}
              </p>
              <p className="text-xs text-accent-green">
                {current.topAgeSegment.split("(")[1]?.replace(")", "")} conversion
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Avg Buyer Income</p>
              <p className="mt-1 font-display text-2xl font-bold text-accent-blue tabular-nums">
                {current.avgBuyerIncome}
              </p>
              <p className="text-xs text-slate-500">annual average</p>
            </div>
          </div>

          {/* Interactive Chart */}
          <div className="flex h-[280px] w-full flex-col rounded-xl border border-white/[0.07] bg-obsidian-950/70 p-4">
            <div className="mb-3 flex flex-col gap-1.5 text-xs sm:flex-row sm:items-center sm:justify-between">
              <span className="font-medium text-slate-200">
                Purchase rate (%) vs. avg income ($K) by age cohort
              </span>
              <div className="flex items-center gap-4 whitespace-nowrap text-xs">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-sm bg-accent-cyan" />
                  Purchase rate (%)
                </span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="h-2.5 w-2.5 rounded-sm bg-accent-blue" />
                  Avg income ($K)
                </span>
              </div>
            </div>

            <div className="min-h-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={current.data}
                  margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
                  barGap={8}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="rgba(255,255,255,0.06)"
                  />
                  <XAxis
                    dataKey="ageGroup"
                    tick={{ fill: "#94A3B8", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="pct"
                    width={40}
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 80]}
                    ticks={[0, 20, 40, 60, 80]}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <YAxis
                    yAxisId="inc"
                    orientation="right"
                    width={44}
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 80]}
                    ticks={[0, 20, 40, 60, 80]}
                    tickFormatter={(v) => `$${v}K`}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                    labelStyle={{ color: "#CBD5E1", marginBottom: 4 }}
                    labelFormatter={(l) => `Age ${l}`}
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
                      name === "purchaseRate"
                        ? [`${value}%`, "Purchase Rate"]
                        : [`$${value}K`, "Avg Income"]
                    }
                  />
                  <Bar
                    yAxisId="pct"
                    isAnimationActive={false}
                    dataKey="purchaseRate"
                    name="purchaseRate"
                    fill="#22D3EE"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={30}
                  />
                  <Bar
                    yAxisId="inc"
                    isAnimationActive={false}
                    dataKey="avgIncomeK"
                    name="avgIncomeK"
                    fill="#3B82F6"
                    radius={[5, 5, 0, 0]}
                    maxBarSize={30}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* SQL Query Drawer */}
          <div>
            <button
              type="button"
              aria-expanded={showSql}
              onClick={() => setShowSql((prev) => !prev)}
              className="group inline-flex items-center gap-2 text-xs font-semibold text-accent-blue transition-colors hover:text-accent-cyan"
            >
              <Code2 className="h-4 w-4" />
              {showSql ? "Hide Cohort MySQL Query" : "Inspect Cohort MySQL Query"}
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
                    bike_cohort_conversion.sql · MySQL 8.0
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
                  <code>{BIKE_SALES_SQL_SNIPPET}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
