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
      className={`math-block-scroll my-1.5 py-0.5 text-center ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
