"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE, withBasePath } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PROFILE.email);
    if (ok) {
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.08] bg-obsidian-950/70 pb-14 pt-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 rounded-2xl border border-white/10 bg-obsidian-900/85 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
          {/* Left Pitch */}
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-cyan">
              Contact
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Looking for a Data Analyst who speaks both{" "}
              <span className="text-accent-cyan">SQL and Business?</span>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-slate-400">
              Open to Data Analyst, BI Analyst, and Reporting Analyst roles in
              Hyderabad, across India, or with remote analytics teams.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-accent-blue px-6 py-3 text-sm font-semibold text-white shadow-btn-blue transition-all hover:-translate-y-0.5 hover:bg-blue-500"
              >
                <Mail className="h-4 w-4" />
                Email Ravi
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex max-w-full items-center gap-2 break-all rounded-full border border-white/15 bg-obsidian-950/70 px-5 py-3 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/[0.06]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-accent-green" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Direct Links */}
          <div className="space-y-3 lg:col-span-5">
            <a
              href={`tel:${PROFILE.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-obsidian-950/60 px-4 py-3.5 text-sm transition-colors hover:border-cyan-400/35"
            >
              <span className="flex items-center gap-3 text-slate-200 tabular-nums">
                <Phone className="h-4 w-4 text-accent-cyan" />
                {PROFILE.phone}
              </span>
              <span className="text-xs text-slate-400">Phone</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-obsidian-950/60 px-4 py-3.5 text-sm transition-colors hover:border-cyan-400/35"
            >
              <span className="flex items-center gap-3 text-slate-200">
                <ArrowUpRight className="h-4 w-4 text-accent-blue" />
                LinkedIn Profile
              </span>
              <span className="text-xs text-slate-400">Connect</span>
            </a>

            <a
              href={withBasePath(PROFILE.resumeFile)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-obsidian-950/60 px-4 py-3.5 text-sm transition-colors hover:border-cyan-400/35"
            >
              <span className="flex items-center gap-3 text-slate-200">
                <FileText className="h-4 w-4 text-accent-cyan" />
                Download Resume (PDF)
              </span>
              <span className="text-xs text-accent-green">ATS Ready</span>
            </a>

            <div className="flex items-center gap-2 px-1 pt-1 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-accent-blue" />
              <span>{PROFILE.location} · Open to Relocation</span>
            </div>
          </div>
        </div>

        {/* Colophon */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Data Analyst &amp; Business Intelligence Portfolio</span>
            <a
              href="#top"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1 font-medium text-slate-300 transition-colors hover:text-white"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 text-accent-cyan" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
