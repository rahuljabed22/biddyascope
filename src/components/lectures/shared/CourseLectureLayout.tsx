"use client";

import React, { useEffect, useState } from "react";
import { Menu, Moon, PanelLeftClose, PanelLeftOpen, Sun, X } from "lucide-react";

export interface CourseSectionItem {
  id: string;
  label: string;
}

interface Props {
  lectureNumber: string;
  sections: CourseSectionItem[];
  renderContent: (isDark: boolean) => React.ReactNode;
}

/**
 * Reusable ultra-clean, mobile-first layout for all course lectures under
 * `src/components/lectures/courses/<subject>/<chapter>/<lecture>/`.
 * Zero cluttered badges, scoped light/dark theme, touch-friendly TOC drawer.
 */
export default function CourseLectureLayout({
  lectureNumber,
  sections,
  renderContent,
}: Props) {
  const [isDark, setIsDark] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSectionId, setActiveSectionId] = useState(
    sections[0]?.id || "intro"
  );
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("bs-lecture-theme");
    if (saved === "dark") setIsDark(true);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("bs-lecture-theme", isDark ? "dark" : "light");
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
    if (!sections.length) return;
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActiveSectionId(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0.05 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [sections]);

  const renderToc = (isMobile = false) => (
    <div>
      <div className="text-xs font-semibold text-[var(--muted)] mb-2 px-1">
        সূচিপত্র
      </div>
      <nav className="space-y-0.5">
        {sections.map((sec) => {
          const active = activeSectionId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={() => isMobile && setDrawerOpen(false)}
              className={`block min-h-[38px] flex items-center px-3 py-2 rounded-lg text-xs transition-colors ${
                active
                  ? "bg-[var(--card)] text-[var(--primary)] font-semibold"
                  : "text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--card)]"
              }`}
            >
              {sec.label}
            </a>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div
      className={`chem-note-scope ${
        isDark ? "dark" : ""
      } rounded-2xl border border-neutral-200 overflow-x-clip bg-[var(--bg)] text-[var(--fg)] transition-colors`}
    >
      {/* Slim Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[var(--primary)] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Ultra-Simple Mobile-First Lecture Sub-Bar */}
      <div className="border-b border-[var(--card-border)] bg-[var(--surface)] px-3 sm:px-5 h-12 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {sections.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                className="lg:hidden min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
                aria-label="সূচিপত্র"
              >
                {drawerOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setSidebarOpen((v) => !v)}
                className="hidden lg:inline-flex min-h-[34px] px-2.5 items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] text-xs font-medium text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                aria-label={sidebarOpen ? "সূচিপত্র লুকান" : "সূচিপত্র দেখান"}
                title={sidebarOpen ? "সূচিপত্র লুকান (পূর্ণ প্রস্থ)" : "সূচিপত্র দেখান"}
              >
                {sidebarOpen ? (
                  <PanelLeftClose className="w-4 h-4" />
                ) : (
                  <PanelLeftOpen className="w-4 h-4" />
                )}
                <span>{sidebarOpen ? "মেনু লুকাও" : "মেনু দেখাও"}</span>
              </button>
            </>
          )}
          <span className="font-bold text-sm sm:text-base truncate">
            {lectureNumber}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsDark((d) => !d)}
          className="min-h-[36px] min-w-[36px] px-2.5 flex items-center justify-center gap-1.5 rounded-lg text-xs font-medium border border-[var(--card-border)] bg-[var(--card)] text-[var(--fg)] cursor-pointer"
          aria-label="থিম বদলান"
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
          <span className="hidden sm:inline">
            {isDark ? "লাইট" : "ডার্ক"}
          </span>
        </button>
      </div>

      {/* Mobile Drawer TOC */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/45 pt-16"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-[var(--surface)] border-r border-[var(--card-border)] p-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {renderToc(true)}
          </div>
        </div>
      )}

      {/* Wide Open-Canvas Main Content (Zero Wasted Side Space) */}
      <div className="px-3 sm:px-5 lg:px-6 py-4 sm:py-6 flex items-start gap-6 lg:gap-7">
        {sections.length > 0 && sidebarOpen && (
          <aside className="hidden lg:block w-56 xl:w-60 shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-3 border-r border-[var(--card-border)]">
            {renderToc(false)}
          </aside>
        )}

        <div
          className={`flex-1 min-w-0 ${
            sections.length > 0 && sidebarOpen
              ? "max-w-[1140px]"
              : "max-w-[1280px] mx-auto"
          }`}
        >
          {renderContent(isDark)}
        </div>
      </div>
    </div>
  );
}
