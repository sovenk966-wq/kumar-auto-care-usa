"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { CategoryIcon } from "./CategoryIcon";

export function HeroQuickBookCard() {
  const [selectedSlug, setSelectedSlug] = useState(SERVICE_CATEGORIES[0].slug);
  const current =
    SERVICE_CATEGORIES.find((c) => c.slug === selectedSlug) ??
    SERVICE_CATEGORIES[0];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-6">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">
            Instant Online Booking
          </span>
          <h2 className="mt-0.5 font-display text-base font-extrabold text-slate-950 sm:text-lg">
            Choose a division to select your service
          </h2>
        </div>
        <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700">
          Step 1 of 3
        </span>
      </div>

      {/* 5 Division Selector Mini-Cards */}
      <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {SERVICE_CATEGORIES.map((category) => {
          const isSelected = category.slug === selectedSlug;
          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => setSelectedSlug(category.slug)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-all cursor-pointer ${
                isSelected
                  ? "border-blue-700 bg-blue-700 text-white shadow-sm"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-200 hover:bg-white"
              }`}
            >
              <CategoryIcon
                name={category.iconName}
                className={`h-4 w-4 shrink-0 ${
                  isSelected ? "text-white" : "text-blue-700"
                }`}
              />
              <span className="truncate">{category.shortName}</span>
            </button>
          );
        })}
        <Link
          href="/book"
          className="flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-50"
        >
          <span>Full Wizard</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Selected Category Preview Box */}
      <div className="mt-3.5 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-slate-900">
            {current.name}
          </span>
          <span className="text-[11px] font-semibold text-slate-500">
            {current.services.length} services available
          </span>
        </div>
        <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {current.services.slice(0, 4).map((srv) => (
            <Link
              key={srv.id}
              href={`/services/${current.slug}?service=${encodeURIComponent(
                srv.id
              )}`}
              className="flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200/80 transition-colors hover:text-blue-700 hover:ring-blue-300"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-600" />
              <span className="truncate">{srv.name}</span>
            </Link>
          ))}
        </div>
      </div>

      <Link
        href={`/services/${current.slug}`}
        className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1220] px-4 text-sm font-bold text-white transition-colors hover:bg-blue-700"
      >
        <span>Continue with {current.shortName}</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
