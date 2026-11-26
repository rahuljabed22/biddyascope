"use client";

import React from "react";
import { Phone } from "lucide-react";
import { getContactPhones, toTelHref } from "@/lib/contact";

interface Props {
  primary?: string | null;
  secondary?: string | null;
  prefix?: string;
  iconClassName?: string;
  textClassName?: string;
}

/**
 * Render one or more clickable contact phone links separated cleanly.
 */
export default function PhoneLinks({
  primary,
  secondary,
  prefix,
  iconClassName = "w-4 h-4 text-neutral-600 shrink-0",
  textClassName = "text-neutral-800 font-semibold",
}: Props) {
  const phones = getContactPhones(primary, secondary);
  if (phones.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <Phone className={iconClassName} />
      {prefix && <span className={textClassName}>{prefix}</span>}
      {phones.map((num, idx) => (
        <React.Fragment key={num}>
          {idx > 0 && <span className="text-neutral-300">/</span>}
          <a
            href={toTelHref(num)}
            className={`${textClassName} hover:text-[#111827] hover:underline`}
          >
            {num}
          </a>
        </React.Fragment>
      ))}
    </div>
  );
}
