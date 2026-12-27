import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({ variant = "dark", compact = false }: BrandLogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "text-white" : "text-slate-950";
  const accentColor = isLight ? "text-blue-400" : "text-blue-700";
  const subColor = isLight ? "text-slate-400" : "text-slate-500";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
          isLight
            ? "border-blue-500/30 bg-blue-600/20 shadow-inner"
            : "border-slate-900 bg-[#0B1220] shadow-sm"
        }`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M5 20.5L8.2 13.8C8.8 12.6 10 11.8 11.3 11.8H20.7C22 11.8 23.2 12.6 23.8 13.8L27 20.5"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.5 22H28.5"
            stroke="#3B82F6"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle
            cx="9.5"
            cy="22"
            r="2.3"
            fill="#0B1220"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <circle
            cx="22.5"
            cy="22"
            r="2.3"
            fill="#0B1220"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? "text-[15px]" : "text-base sm:text-[17px]"
          } ${textColor}`}
        >
          KUMAR <span className={accentColor}>AUTO CARE</span>
        </span>
        <span
          className={`mt-1 text-[10px] font-bold uppercase tracking-[0.2em] ${subColor}`}
        >
          USA · New Jersey
        </span>
      </span>
    </span>
  );
}
