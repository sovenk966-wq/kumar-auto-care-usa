"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { CategoryIcon } from "./CategoryIcon";

export function QuickBookingLauncher() {
  const [activeSlug, setActiveSlug] = useState(SERVICE_CATEGORIES[0].slug);
  const activeCategory =
    SERVICE_CATEGORIES.find((c) => c.slug === activeSlug) ??
    SERVICE_CATEGORIES[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.03),0_12px_32px_-8px_rgba(15,23,42,0.07)]">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 border-b border-slate-200 bg-slate-50/80 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-700">
            Interactive Service Matrix
          </span>
          <h3 className="mt-1 font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
            Explore &amp; pre-select any individual service
          </h3>
        </div>
        <Link
          href={`/services/${activeCategory.slug}`}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-700 sm:text-sm"
        >
          <span>Open Full {activeCategory.shortName} Page</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Category Tabs */}
      <div className="border-b border-slate-200 bg-white px-5 py-3.5 sm:px-7">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = category.slug === activeSlug;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => setActiveSlug(category.slug)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all cursor-pointer sm:text-sm ${
                  isActive
                    ? "border-blue-700 bg-blue-700 text-white shadow-sm shadow-blue-700/20"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-200 hover:bg-white"
                }`}
              >
                <CategoryIcon name={category.iconName} className="h-4 w-4" />
                <span>{category.name}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-200/80 text-slate-600"
                  }`}
                >
                  {category.services.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Structured Mini-Cards Grid */}
      <div className="p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {activeCategory.services.map((item) => (
            <Link
              key={item.id}
              href={`/services/${activeCategory.slug}?service=${encodeURIComponent(
                item.id
              )}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/60 p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-slate-950 group-hover:text-blue-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                    <span>{item.name}</span>
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-200/60 pt-2.5 text-[11px] font-bold text-blue-700">
                <span>Pre-select &amp; Book</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
