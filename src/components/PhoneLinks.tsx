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
  iconClassName = "w-4 h-4 text-teal-700 shrink-0",
  textClassName = "text-[#0B162C]/85 font-semibold",
}: Props) {
  const phones = getContactPhones(primary, secondary);
  if (phones.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <Phone className={iconClassName} />
      {prefix && <span className={textClassName}>{prefix}</span>}
      {phones.map((num, idx) => (
        <React.Fragment key={num}>
          {idx > 0 && <span className="text-[#0B162C]/35">/</span>}
          <a
            href={toTelHref(num)}
            className={`${textClassName} hover:text-teal-800 hover:underline`}
          >
            {num}
          </a>
        </React.Fragment>
      ))}
    </div>
  );
}
