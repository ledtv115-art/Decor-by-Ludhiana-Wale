"use client";

import React from "react";

interface BrandMarkProps {
  theme?: "light" | "dark";
  compact?: boolean;
}

export function BrandMark({ theme = "light", compact = false }: BrandMarkProps) {
  const strokeColor = "#C6A46A";
  const primaryText = theme === "light" ? "text-ivory" : "text-midnight";
  const subText = theme === "light" ? "text-champagne-light" : "text-champagne-dark";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex items-center justify-center w-10 h-10 shrink-0">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          aria-hidden="true"
        >
          <rect
            x="6"
            y="6"
            width="36"
            height="36"
            transform="rotate(45 24 24)"
            stroke={strokeColor}
            strokeWidth="1.1"
          />
          <rect
            x="9.5"
            y="9.5"
            width="29"
            height="29"
            stroke={strokeColor}
            strokeWidth="0.7"
            strokeOpacity="0.65"
          />
          <text
            x="24"
            y="27.5"
            textAnchor="middle"
            fill={strokeColor}
            fontSize="12"
            fontFamily="var(--font-playfair), Georgia, serif"
            fontStyle="italic"
            letterSpacing="0.06em"
          >
            D
          </text>
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-editorial text-[15px] sm:text-[17px] tracking-[0.2em] uppercase ${primaryText}`}
          >
            Decor
          </span>
          <span
            className={`text-[9px] sm:text-[10px] tracking-[0.26em] uppercase mt-1 ${subText}`}
          >
            by Ludhiana Wale
          </span>
        </div>
      )}
    </div>
  );
}
