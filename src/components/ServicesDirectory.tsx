"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  getAllServicesFlat,
  SERVICE_CATEGORIES,
  TOTAL_SUB_SERVICES,
} from "@/data/services";
import { ServiceCategoryCard } from "./ServiceCategoryCard";

export function ServicesDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const allServices = useMemo(() => getAllServicesFlat(), []);

  const filteredServices = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return [];
    return allServices.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        item.categoryName.toLowerCase().includes(trimmed)
    );
  }, [allServices, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="space-y-10">
      {/* Live Search Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <div className="mx-auto max-w-2xl">
          <label
            htmlFor="services-search"
            className="mb-2 block text-center text-xs font-bold uppercase tracking-[0.18em] text-blue-700"
          >
            Instant Service Directory Search
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              id="services-search"
              name="q"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search all ${TOTAL_SUB_SERVICES} services (e.g. title transfer, windshield, key fob, dent)...`}
              aria-label="Search all automotive services"
              className="min-h-[54px] w-full rounded-2xl border border-slate-300 bg-slate-50/70 pl-12 pr-4 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-600/10"
            />
          </div>
        </div>
      </div>

      {/* Matching Sub-Service Cards */}
      {isSearching && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-extrabold text-slate-950">
              {filteredServices.length} matching service
              {filteredServices.length === 1 ? "" : "s"}
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-xs font-bold text-blue-700 hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>
          {filteredServices.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              No services matched &ldquo;{searchQuery}&rdquo;. Try searching
              &ldquo;registration&rdquo;, &ldquo;paint&rdquo;,
              &ldquo;glass&rdquo;, &ldquo;key&rdquo;, or &ldquo;finance&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <Link
                  key={`${service.categorySlug}-${service.id}`}
                  href={`/services/${service.categorySlug}?service=${encodeURIComponent(
                    service.id
                  )}`}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    {service.categoryShortName}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-950 group-hover:text-blue-700">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 border-t border-slate-200/60 pt-2.5 text-xs font-bold text-blue-700">
                    <span>Pre-select &amp; Book</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* All 5 Service Categories */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICE_CATEGORIES.map((category, idx) => (
          <div
            key={category.slug}
            className={idx === 0 ? "md:col-span-2 lg:col-span-1" : ""}
          >
            <ServiceCategoryCard category={category} index={idx} />
          </div>
        ))}
      </div>
    </div>
  );
}
