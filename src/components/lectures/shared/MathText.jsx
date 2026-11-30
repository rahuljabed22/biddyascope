"use client";

import React, { useMemo } from 'react';
import katex from 'katex';

export function MathInline({ tex, className = '' }) {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      }),
    [tex]
  );
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathBlock({ tex, className = '' }) {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      }),
    [tex]
  );
  return (
    <div
      className={`my-3 px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] overflow-x-auto ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
