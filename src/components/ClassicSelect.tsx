"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  label?: string;
  placeholder?: string;
  disabled?: boolean;
}

/**
 * Classic monochrome dropdown: popover menu on desktop, touch bottom-sheet on mobile.
 */
export default function ClassicSelect({
  value,
  onChange,
  options,
  label,
  placeholder = "Select an option",
  disabled = false,
}: Props) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    function handleMouseDown(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    if (!isMobile) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  function handleSelect(opt: SelectOption) {
    if (opt.disabled) return;
    onChange(opt.value);
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-2 rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-left text-sm text-[#111827] hover:border-neutral-400 focus:outline-none focus:border-[#111827] focus:ring-1 focus:ring-[#111827] transition-colors cursor-pointer disabled:opacity-50"
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <>
          {/* Desktop Popover */}
          <div
            role="listbox"
            className="hidden sm:block absolute left-0 right-0 z-50 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-neutral-200 bg-white py-1 shadow-lg shadow-black/5"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={opt.disabled}
                  onClick={() => handleSelect(opt)}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    isSelected
                      ? "bg-[#F5F5F3] font-semibold text-[#111827]"
                      : "text-neutral-700 hover:bg-[#F5F5F3]"
                  }`}
                >
                  <span className="leading-snug">{opt.label}</span>
                  {isSelected && (
                    <Check className="w-4 h-4 text-[#111827] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Bottom Sheet */}
          <div
            className="fixed inset-0 z-50 flex items-end bg-black/40 backdrop-blur-[1px] sm:hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setOpen(false);
              }
            }}
          >
            <div className="w-full rounded-t-2xl bg-white border-t border-neutral-200 max-h-[75vh] flex flex-col">
              <div className="w-10 h-1 rounded-full bg-neutral-300 mx-auto mt-2.5 mb-1 shrink-0" />
              <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-200 shrink-0">
                <span className="text-sm font-bold text-[#111827]">
                  {label || placeholder}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="p-1 rounded-lg text-neutral-500 hover:text-[#111827] hover:bg-neutral-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div
                role="listbox"
                className="overflow-y-auto divide-y divide-neutral-100 pb-6"
              >
                {options.map((opt) => {
                  const isSelected = opt.value === value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={opt.disabled}
                      onClick={() => handleSelect(opt)}
                      className={`min-h-[48px] w-full flex items-center justify-between gap-3 px-5 py-3 text-left text-sm transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                        isSelected
                          ? "bg-[#F5F5F3] font-semibold text-[#111827]"
                          : "text-neutral-700 active:bg-neutral-100"
                      }`}
                    >
                      <span className="leading-relaxed">{opt.label}</span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#111827] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
