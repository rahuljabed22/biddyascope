"use client";

import React from 'react';
import { Lightbulb, AlertTriangle, Sparkles, BookOpen } from 'lucide-react';

const STYLES = {
  analogy: {
    icon: Sparkles,
    border: 'border-l-4 border-[var(--purple)]',
    iconColor: 'text-[var(--purple)]',
    bg: 'bg-[var(--card)]',
  },
  tip: {
    icon: Lightbulb,
    border: 'border-l-4 border-[var(--success)]',
    iconColor: 'text-[var(--success)]',
    bg: 'bg-[var(--card)]',
  },
  warning: {
    icon: AlertTriangle,
    border: 'border-l-4 border-[var(--warning)]',
    iconColor: 'text-[var(--warning)]',
    bg: 'bg-[var(--card)]',
  },
  info: {
    icon: BookOpen,
    border: 'border-l-4 border-[var(--primary)]',
    iconColor: 'text-[var(--primary)]',
    bg: 'bg-[var(--card)]',
  },
};

export default function Callout({ type = 'info', title, children }) {
  const cfg = STYLES[type] || STYLES.info;
  const Icon = cfg.icon;

  return (
    <div className={`my-5 rounded-r-xl border border-[var(--card-border)] ${cfg.border} ${cfg.bg} p-4`}>
      {title && (
        <div className="flex items-center gap-2 font-semibold text-sm mb-2 text-[var(--fg)]">
          <Icon className={`w-4 h-4 shrink-0 ${cfg.iconColor}`} />
          <span>{title}</span>
        </div>
      )}
      <div className="text-sm leading-relaxed text-[var(--muted)] space-y-2">{children}</div>
    </div>
  );
}
