"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { CategoryIcon } from "./CategoryIcon";

export function HeroQuickBookCard() {
  const router = useRouter();
  const [selectedSlug, setSelectedSlug] = useState(SERVICE_CATEGORIES[0].slug);
  const current =
    SERVICE_CATEGORIES.find((c) => c.slug === selectedSlug) ??
    SERVICE_CATEGORIES[0];

  const handleContinue = () => {
    router.push(`/services/${current.slug}#booking-flow`);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/5 sm:p-6">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">
            Quick Online Booking
          </span>
          <h2 className="mt-0.5 font-display text-base font-extrabold leading-snug text-slate-950 sm:text-lg">
            1. Tap a category &amp; press Continue
          </h2>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700">
          Step 1 of 3
        </span>
      </div>

      {/* 5 Clean Selectable Category Rows/Cards — zero truncation on mobile */}
      <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {SERVICE_CATEGORIES.map((category) => {
          const isSelected = category.slug === selectedSlug;
          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => setSelectedSlug(category.slug)}
              aria-pressed={isSelected}
              className={`flex min-h-[46px] items-center justify-between gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-bold transition-all cursor-pointer sm:text-[13px] ${
                isSelected
                  ? "border-blue-700 bg-blue-50/70 text-blue-950 shadow-2xs"
                  : "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-200 hover:bg-white"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                    isSelected
                      ? "bg-blue-700 text-white"
                      : "bg-white text-blue-700 ring-1 ring-slate-200"
                  }`}
                >
                  <CategoryIcon name={category.iconName} className="h-4 w-4" />
                </span>
                <span className="leading-tight">{category.name}</span>
              </span>

              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  isSelected
                    ? "border-blue-700 bg-blue-700 text-white"
                    : "border-slate-300 bg-white"
                }`}
              >
                {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
              </span>
            </button>
          );
        })}
      </div>

      {/* Popular Quick Pre-Select Chips */}
      <div className="mt-3.5 rounded-2xl border border-slate-200/80 bg-slate-50 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-slate-700">
            Popular in {current.shortName}:
          </span>
          <span className="text-[11px] font-semibold text-slate-500">
            {current.services.length} options
          </span>
        </div>
        <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {current.services.slice(0, 2).map((srv) => (
            <Link
              key={srv.id}
              href={`/services/${current.slug}?service=${encodeURIComponent(
                srv.id
              )}#booking-flow`}
              className="flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/80 transition-colors hover:text-blue-700 hover:ring-blue-300"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-600" />
              <span className="truncate">{srv.name}</span>
            </Link>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleContinue}
        className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 text-sm font-extrabold text-white shadow-md shadow-blue-900/15 transition-all hover:bg-blue-800 active:scale-[0.99] cursor-pointer sm:text-base"
      >
        <span>Continue with {current.shortName}</span>
        <ArrowRight className="h-4.5 w-4.5 shrink-0" />
      </button>
    </div>
  );
}
