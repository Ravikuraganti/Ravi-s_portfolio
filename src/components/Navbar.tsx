"use client";

import React, { useEffect, useState } from "react";
import { PROFILE, withBasePath } from "@/data/portfolio";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function AnalyticsLogoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="13" width="4" height="8" rx="1.5" fill="#3B82F6" />
      <rect x="10" y="8.5" width="4" height="12.5" rx="1.5" fill="#22D3EE" />
      <rect x="17" y="4" width="4" height="17" rx="1.5" fill="#34D399" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 240) {
        setActiveSection("");
        return;
      }

      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveSection("contact");
        return;
      }

      const threshold = scrollY + 150;
      let current = "";
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= threshold) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Brand Identity */}
        <a
          href="#top"
          onClick={handleBrandClick}
          className="group flex shrink-0 items-center gap-3 transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-obsidian-900">
            <AnalyticsLogoIcon className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight text-white">
              {PROFILE.name}
            </span>
            <span className="block text-xs text-slate-400">
              {PROFILE.title}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative whitespace-nowrap py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Resume CTA */}
        <div className="hidden lg:block">
          <a
            href={withBasePath(PROFILE.resumeFile)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-blue-400/35 bg-blue-500/[0.08] px-4 py-2 text-xs font-semibold text-white transition-all hover:border-cyan-400/50 hover:bg-blue-500/[0.16]"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5 text-accent-cyan" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-obsidian-900 p-2 text-slate-200 transition-colors hover:border-white/20 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile"
          className="border-t border-white/[0.08] bg-obsidian-950/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-500/10 text-white"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                  )}
                </a>
              );
            })}
            <a
              href={withBasePath(PROFILE.resumeFile)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-400/35 bg-blue-500/10 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Resume
              <ArrowUpRight className="h-4 w-4 text-accent-cyan" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
