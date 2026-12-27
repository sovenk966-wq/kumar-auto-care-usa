import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceCategory } from "@/data/services";
import { CategoryIcon } from "./CategoryIcon";

interface ServiceCategoryCardProps {
  category: ServiceCategory;
  featured?: boolean;
}

export function ServiceCategoryCard({
  category,
  featured = false,
}: ServiceCategoryCardProps) {
  const previewItems = category.services.slice(0, 3);
  const remainingCount = Math.max(0, category.services.length - 3);

  return (
    <Link
      href={`/services/${category.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl hover:shadow-slate-900/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
        featured ? "lg:flex-col" : ""
      }`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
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
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-md">
            {category.badge}
          </span>
          <span className="inline-flex items-center rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-sm">
            {category.services.length} Services
          </span>
        </div>

        <div className="absolute bottom-3.5 left-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-950/40 transition-transform duration-300 group-hover:scale-105">
          <CategoryIcon name={category.iconName} className="h-5 w-5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl font-extrabold tracking-tight text-slate-950 transition-colors group-hover:text-red-600">
          {category.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {category.cardSummary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {previewItems.map((item) => (
            <span
              key={item.id}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
            >
              {item.name}
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="rounded-lg bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700">
              +{remainingCount} more
            </span>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-sm font-bold text-red-600 transition-colors group-hover:text-red-700">
            Select Services &amp; Book
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-red-600 transition-all group-hover:translate-x-1 group-hover:bg-red-600 group-hover:text-white">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
