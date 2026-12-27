"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { CategoryIcon } from "./CategoryIcon";

export function QuickBookingLauncher() {
  const [activeSlug, setActiveSlug] = useState(SERVICE_CATEGORIES[0].slug);
  const activeCategory =
    SERVICE_CATEGORIES.find((c) => c.slug === activeSlug) ??
    SERVICE_CATEGORIES[0];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-600">
            Quick Start Booking
          </span>
          <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-950 sm:text-xl">
            Pick a service to pre-select &amp; book on WhatsApp
          </h3>
        </div>
        <Link
          href={`/services/${activeCategory.slug}`}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-red-600"
        >
          <span>Open {activeCategory.shortName}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Category Pills */}
      <div className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
        {SERVICE_CATEGORIES.map((category) => {
          const isActive = category.slug === activeSlug;
          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => setActiveSlug(category.slug)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                isActive
                  ? "border-red-600 bg-red-600 text-white shadow-md shadow-red-600/20"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
              }`}
            >
              <CategoryIcon name={category.iconName} className="h-4 w-4" />
              <span>{category.shortName}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-service chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        {activeCategory.services.slice(0, 8).map((item) => (
          <Link
            key={item.id}
            href={`/services/${activeCategory.slug}?service=${encodeURIComponent(
              item.id
            )}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-all hover:border-red-300 hover:bg-red-50 hover:text-red-700"
          >
            <span>{item.name}</span>
            <ArrowRight className="h-3 w-3 opacity-60" />
          </Link>
        ))}
        {activeCategory.services.length > 8 && (
          <Link
            href={`/services/${activeCategory.slug}`}
            className="inline-flex items-center rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-600"
          >
            +{activeCategory.services.length - 8} more services →
          </Link>
        )}
      </div>
    </div>
  );
}
