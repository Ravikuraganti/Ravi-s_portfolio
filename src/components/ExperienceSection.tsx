import React from "react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";
import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-white/[0.08] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-cyan">
            Experience &amp; Education
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Analytics Experience &amp; Academic Credentials
          </h2>
          <p className="text-base leading-relaxed text-slate-400 sm:text-[17px]">
            Current Data Analyst experience at Madul Tech Software Private
            Limited in Hyderabad, preceded by UK commercial operations and daily
            financial reporting experience in London (Oct 2022 – Jan 2024).
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Professional Experience (7 cols) */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Briefcase className="h-4 w-4 text-accent-blue" />
              Professional Experience
            </div>

            {EXPERIENCE.map((exp) => (
              <div
                key={exp.company}
                className="rounded-2xl border border-white/10 bg-obsidian-900/80 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div>
                    <p className="text-xs font-medium text-accent-cyan">
                      {exp.highlightTag}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                      {exp.role}
                      {exp.roleProgression && (
                        <span className="ml-2 text-xs font-normal italic text-slate-400">
                          ({exp.roleProgression})
                        </span>
                      )}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-accent-blue">
                      {exp.company}
                    </p>
                  </div>

                  <div className="space-y-1 text-xs text-slate-400 sm:text-right">
                    <p className="inline-flex items-center gap-1.5 font-medium text-slate-200 sm:justify-end">
                      <Calendar className="h-3.5 w-3.5 text-accent-cyan" />
                      {exp.period}
                    </p>
                    <p className="flex items-center gap-1.5 sm:justify-end">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {exp.location}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  {exp.summary}
                </p>

                {exp.projects && exp.projects.length > 0 && (
                  <div className="mt-6 space-y-6">
                    {exp.projects.map((proj) => (
                      <div
                        key={proj.title}
                        className="border-l-2 border-cyan-400/40 pl-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-sm font-semibold text-white">
                            {proj.title}
                            {proj.roleNote && (
                              <span className="ml-1.5 text-xs font-normal italic text-slate-400">
                                ({proj.roleNote})
                              </span>
                            )}
                          </h4>
                          <span className="text-[11px] font-medium text-accent-cyan">
                            {proj.stack}
                          </span>
                        </div>
                        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-400">
                          {proj.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-3">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-400">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Education (5 cols) */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <GraduationCap className="h-4 w-4 text-accent-cyan" />
              Academic Foundation
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-white/10 bg-obsidian-900/80 p-6 transition-colors hover:border-white/20"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-accent-cyan">
                      {edu.year}
                    </span>
                    <span className="text-slate-400">{edu.location}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold leading-snug text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent-blue">
                    {edu.institution}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {edu.focus}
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
