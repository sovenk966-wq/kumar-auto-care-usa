import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { ServiceCategory } from "@/data/services";
import { CategoryIcon } from "./CategoryIcon";

interface ServiceCategoryCardProps {
  category: ServiceCategory;
  index?: number;
  featured?: boolean;
}

export function ServiceCategoryCard({
  category,
  index,
  featured = false,
}: ServiceCategoryCardProps) {
  const previewItems = category.services.slice(0, 4);
  const remainingCount = Math.max(0, category.services.length - 4);
  const indexLabel =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <Link
      href={`/services/${category.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/95 bg-white p-2.5 shadow-[0_1px_3px_rgba(15,23,42,0.03),0_10px_28px_-6px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_18px_40px_-10px_rgba(29,78,216,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
    >
      {/* Framed Media Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-900">
        <Image
          src={category.image}
          alt={category.imageAlt}
          fill
          sizes={
            featured
              ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/75 via-[#0B1220]/15 to-transparent" />

        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B1220]/80 px-3 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-md">
            {indexLabel && (
              <span className="text-blue-400">{indexLabel} ·</span>
            )}
            <span>{category.badge}</span>
          </span>
          <span className="inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {category.services.length} Services
          </span>
        </div>
      </div>

      {/* Structured Card Content */}
      <div className="flex flex-1 flex-col px-3.5 pb-3 pt-4 sm:px-4">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-700 transition-colors group-hover:border-blue-700 group-hover:bg-blue-700 group-hover:text-white">
            <CategoryIcon name={category.iconName} className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-xl font-extrabold tracking-tight text-slate-950 transition-colors group-hover:text-blue-700">
              {category.name}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {category.cardSummary}
            </p>
          </div>
        </div>

        {/* Nested Sub-Service Checklist Card */}
        <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-3.5">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Included Services
          </p>
          <ul className="space-y-1.5">
            {previewItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-2 text-xs font-semibold text-slate-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                <span className="truncate">{item.name}</span>
              </li>
            ))}
          </ul>
          {remainingCount > 0 && (
            <p className="mt-2 border-t border-slate-200/70 pt-2 text-[11px] font-bold text-blue-700">
              + {remainingCount} more {category.shortName.toLowerCase()} options
            </p>
          )}
        </div>

        {/* Structured Footer Button Bar */}
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-950 px-4 py-3 text-white transition-colors group-hover:bg-blue-700">
          <span className="text-xs font-bold uppercase tracking-wider sm:text-[13px]">
            Open &amp; Select Services
          </span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
