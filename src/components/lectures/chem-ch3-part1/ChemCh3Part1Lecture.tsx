"use client";

import React, { useEffect, useState } from "react";
import {
  Atom,
  BookOpen,
  ChevronRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import ChemCh3Part1 from "./ChemCh3Part1.jsx";
import { CH3_PART1_SECTIONS } from "./ch3Part1Sections.js";

export default function ChemCh3Part1Lecture() {
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("part-0");
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const saved =
      typeof window !== "undefined"
        ? localStorage.getItem("bs-chem-notes-theme")
        : null;
    if (saved === "dark") setIsDark(true);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("bs-chem-notes-theme", isDark ? "dark" : "light");
    }
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setReadProgress(
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = CH3_PART1_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0.05 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const renderTocLinks = (onClickAfter?: () => void) => (
    <nav className="space-y-1">
      {CH3_PART1_SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={onClickAfter}
            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs transition-colors ${
              active
                ? "bg-[var(--primary)] text-[var(--primary-fg)] font-semibold"
                : "text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--card)]"
            }`}
          >
            <span className="truncate">{sec.label}</span>
            <span
              className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-mono ${
                active
                  ? "bg-white/20 text-white"
                  : "bg-[var(--card)] border border-[var(--card-border)]"
              }`}
            >
              {sec.badge}
            </span>
          </a>
        );
      })}
    </nav>
  );

  return (
    <div
      className={`chem-note-scope ${
        isDark ? "dark" : ""
      } rounded-2xl border border-neutral-200 overflow-hidden bg-[var(--bg)] text-[var(--fg)] transition-colors`}
    >
      {/* Fixed reading progress bar at top of screen */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[var(--primary)] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Lecture Sub-Toolbar (TOC Drawer trigger + Reading Progress + Light/Dark Mode) */}
      <div className="border-b border-[var(--card-border)] bg-[var(--surface)] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
            aria-label="সূচিপত্র খুলুন"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
          <div className="w-8 h-8 rounded-lg bg-[var(--primary)] text-[var(--primary-fg)] flex items-center justify-center shrink-0">
            <Atom className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-bold text-sm truncate leading-tight">
              ইন্টারেক্টিভ রসায়ন ক্লাস নোট — ৩ডি অরবিটাল, পর্যায় সারণি ও মূল বই
            </div>
            <div className="text-[11px] text-[var(--muted)] truncate">
              HSC রসায়ন ১ম পত্র · অধ্যায় ৩ (পর্ব ১: অনুচ্ছেদ ৩.১ ও ৩.১.১ · ৭ ধাপ + ৩টি অ্যানিমেশন)
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden md:inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-[var(--card)] border border-[var(--card-border)] text-[var(--muted)]">
            <BookOpen className="w-3.5 h-3.5 text-[var(--primary)]" />
            পড়া হয়েছে {Math.round(readProgress)}%
          </span>
          <button
            type="button"
            onClick={() => setIsDark((d) => !d)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] hover:border-[var(--primary)] cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
            <span>{isDark ? "লাইট মোড" : "ডার্ক মোড"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer TOC */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50 pt-16"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-[var(--surface)] border-r border-[var(--card-border)] p-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-3">
              ক্লাস নোটের সূচিপত্র
            </div>
            {renderTocLinks(() => setMobileMenuOpen(false))}
          </div>
        </div>
      )}

      {/* Main Two-Column Interactive Class Note Layout */}
      <div className="px-4 sm:px-6 py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Sticky Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20 space-y-4">
          <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--surface)] p-4 shadow-sm">
            <div className="text-xs font-bold text-[var(--muted)] mb-3 flex items-center justify-between">
              <span>অধ্যায় ৩ · পর্ব ১ সূচিপত্র</span>
              <span className="font-mono text-[11px]">
                {Math.round(readProgress)}%
              </span>
            </div>
            {renderTocLinks()}
          </div>

          <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-4 text-xs space-y-2">
            <div className="font-semibold text-[var(--fg)]">পরবর্তী পর্বসমূহ</div>
            <div className="flex items-center justify-between text-[var(--muted)] py-1 border-b border-[var(--card-border)]">
              <span>পর্ব ২: ৩.১.২ s-ব্লক মৌল</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
            <div className="flex items-center justify-between text-[var(--muted)] py-1">
              <span>পর্ব ৩: ৩.১.৩ p-ব্লক মৌল</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </aside>

        {/* Full 7-Part Merged Interactive Class Note */}
        <div className="lg:col-span-9 min-w-0">
          <ChemCh3Part1 isDark={isDark} />
        </div>
      </div>
    </div>
  );
}
