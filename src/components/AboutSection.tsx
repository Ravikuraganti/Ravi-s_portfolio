import React from "react";
import { ABOUT_WORKFLOW, PROFILE } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-white/[0.08] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative */}
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-cyan">
              About Ravi
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Bridging Commercial Operations &amp; Business Intelligence
            </h2>
            <p className="text-base leading-relaxed text-slate-400">
              Currently working as a{" "}
              <strong className="font-medium text-slate-200">
                Data Analyst
              </strong>{" "}
              (progressed from Data Associate) at{" "}
              <strong className="font-medium text-slate-200">
                Madul Tech Software Private Limited
              </strong>{" "}
              in Hyderabad, backed by an{" "}
              <strong className="font-medium text-slate-200">
                MSc in Management &amp; International Business
              </strong>{" "}
              from Birmingham City University (UK), a{" "}
              <strong className="font-medium text-slate-200">B.Com</strong> from
              GITAM University, and two years handling daily financial
              reconciliation and transaction reporting in London.
            </p>
            <p className="text-base leading-relaxed text-slate-400">
              Based in{" "}
              <strong className="font-medium text-slate-200">
                {PROFILE.location}
              </strong>{" "}
              and open to relocation, I focus on SQL queries, Python/Pandas
              analysis, Excel models, statistical segmentation, and intuitive
              Power BI / Tableau dashboards that help teams act with clarity.
            </p>
          </div>

          {/* Right 3-Step Analytical Approach */}
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Analytical Approach
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ABOUT_WORKFLOW.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-obsidian-900/75 p-5"
                >
                  <span className="font-mono text-xs font-semibold text-accent-cyan">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
