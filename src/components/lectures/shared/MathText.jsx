"use client";

import React, { memo, useMemo } from 'react';
import katex from 'katex';

export const MathInline = memo(function MathInline({ tex, className = '' }) {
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
});

export const MathBlock = memo(function MathBlock({ tex, className = '' }) {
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
      className={`math-block-scroll my-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[var(--card)] border border-[var(--card-border)] ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
