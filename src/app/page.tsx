import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectDashboardCards from "@/components/ProjectDashboardCards";
import EcommerceCaseStudy from "@/components/EcommerceCaseStudy";
import ChurnCaseStudy from "@/components/ChurnCaseStudy";
import BikeSalesCaseStudy from "@/components/BikeSalesCaseStudy";
import SuperstoreCaseStudy from "@/components/SuperstoreCaseStudy";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ExperienceSection from "@/components/ExperienceSection";
import AboutSection from "@/components/AboutSection";
import ContactFooter from "@/components/ContactFooter";
import { ArrowDown } from "lucide-react";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />

        {/* SELECTED WORK: 3-Column BI Dashboard Showcase + Interactive Deep-Dives */}
        <section
          id="work"
          className="scroll-mt-20 py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            {/* Section Header Row */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-cyan">
                  Selected Work
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Case Studies &amp; Projects
                </h2>
              </div>

              <a
                href="#case-study-ecommerce"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent-cyan transition-colors hover:text-white"
              >
                Explore Interactive Analysis
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* 3-Column Miniature BI Dashboard Cards */}
            <div className="mt-10">
              <ProjectDashboardCards />
            </div>

            {/* Interactive Case Study Workbenches */}
            <div className="mt-16 space-y-10">
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Interactive Case Study Breakdowns
                </span>
                <span className="h-px flex-1 bg-white/[0.08]" />
              </div>

              <EcommerceCaseStudy />
              <ChurnCaseStudy />
              <BikeSalesCaseStudy />
              <SuperstoreCaseStudy />
            </div>
          </div>
        </section>

        <CapabilitiesSection />
        <ExperienceSection />
        <AboutSection />
      </main>

      <ContactFooter />
    </div>
  );
}
