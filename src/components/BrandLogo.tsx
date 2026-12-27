import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({ variant = "dark", compact = false }: BrandLogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "text-white" : "text-slate-950";
  const subColor = isLight ? "text-slate-300" : "text-slate-600";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
          isLight
            ? "border-white/15 bg-gradient-to-br from-slate-800 to-slate-950 shadow-lg shadow-black/30"
            : "border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 shadow-sm"
        }`}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Precision half-gear arch */}
          <path
            d="M6.5 17.5A9.5 9.5 0 0 1 25.5 17.5"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          {/* Sleek car roofline silhouette */}
          <path
            d="M4.5 21.5L7.8 14.8C8.3 13.7 9.4 13 10.6 13H21.4C22.6 13 23.7 13.7 24.2 14.8L27.5 21.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Accent crimson speed curve */}
          <path
            d="M3.5 22.5H28.5"
            stroke="#DC2626"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="9.5" cy="22.5" r="2.2" fill="#0B0F17" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="22.5" cy="22.5" r="2.2" fill="#0B0F17" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? "text-[15px]" : "text-base sm:text-[17px]"
          } ${textColor}`}
        >
          KUMAR <span className="text-red-500">AUTO CARE</span>
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${subColor}`}
        >
          USA · New Jersey
        </span>
      </span>
    </span>
  );
}
