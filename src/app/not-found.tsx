import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { CategoryIcon } from "@/components/CategoryIcon";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 pb-28 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-2xs sm:p-12">
        <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-blue-700">
          404 · Page Not Found
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600 sm:text-base">
          Choose one of our 5 New Jersey automotive service divisions below or
          return to the homepage.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-blue-700 px-5 text-sm font-bold text-white hover:bg-blue-800"
          >
            Back to Homepage
          </Link>
          <Link
            href="/book"
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-slate-900 hover:border-blue-300"
          >
            Book a Service Online
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-5">
          {SERVICE_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/services/${cat.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all hover:border-blue-300 hover:bg-white"
            >
              <div>
                <CategoryIcon
                  name={cat.iconName}
                  className="h-5 w-5 text-blue-700"
                />
                <span className="mt-2.5 block font-display text-sm font-extrabold text-slate-950 group-hover:text-blue-700">
                  {cat.shortName}
                </span>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-blue-700">
                <span>Open</span>
                <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
