"use client";

import React, { useState } from "react";
import { Maximize2, Minimize2, RotateCcw, Sparkles } from "lucide-react";

interface Props {
  code: string;
  title: string;
  lang: "bn" | "en";
}

function buildSrcDoc(rawCode: string): string {
  const trimmed = rawCode.trim();
  if (/<!doctype\s+html/i.test(trimmed) || /<html[\s>]/i.test(trimmed)) {
    return trimmed;
  }
  return `<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 20px;
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    background: #ffffff;
    color: #111827;
    line-height: 1.6;
  }
</style>
</head>
<body>
${trimmed}
</body>
</html>`;
}

export default function DynamicCodeSandbox({ code, title, lang }: Props) {
  const isBn = lang === "bn";
  const [reloadKey, setReloadKey] = useState(0);
  const [expanded, setExpanded] = useState(false);

  if (!code.trim()) {
    return (
      <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center text-sm text-neutral-500">
        {isBn
          ? "এই লেকচারে এখনো কোনো অ্যানিমেশন কোড যুক্ত করা হয়নি।"
          : "No interactive animation code has been added to this lecture yet."}
      </div>
    );
  }

  return (
    <div
      className={`bg-white border border-neutral-200 rounded-2xl overflow-hidden flex flex-col bs-animate-fade-up ${
        expanded ? "fixed inset-3 z-50 shadow-2xl" : ""
      }`}
    >
      <div className="px-4 py-3 border-b border-neutral-200 bg-[#FAFAF8] flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {isBn ? "ইন্টারঅ্যাক্টিভ অ্যানিমেশন ক্যানভাস" : "Interactive Animation Canvas"}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isBn ? "রিসেট" : "Replay"}</span>
          </button>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer"
          >
            {expanded ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>{isBn ? "ছোট করুন" : "Exit Full"}</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{isBn ? "বড় স্ক্রিন" : "Fullscreen"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <iframe
        key={reloadKey}
        title={title}
        srcDoc={buildSrcDoc(code)}
        sandbox="allow-scripts"
        className={`w-full border-0 bg-white ${
          expanded ? "flex-1 min-h-0" : "h-[72vh] min-h-[460px]"
        }`}
      />
    </div>
  );
}
