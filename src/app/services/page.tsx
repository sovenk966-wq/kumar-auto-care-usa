import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { TOTAL_SUB_SERVICES } from "@/data/services";
import { ServicesDirectory } from "@/components/ServicesDirectory";

export const metadata: Metadata = {
  title: "All 46 Automotive & DMV Services in New Jersey",
  description: `Browse all ${TOTAL_SUB_SERVICES} automotive services at ${BUSINESS.name}: NJ DMV Services, Buy · Sell · Trade · Finance, Auto Body & Paint, Auto Glass, and Car Key Making.`,
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="pb-24 md:pb-16">
      <section className="bg-grid-slate border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500"
          >
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-blue-700">All Services</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                Complete Service Catalog
              </span>
              <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                New Jersey Auto &amp; DMV Services
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Search across all {TOTAL_SUB_SERVICES} individual services or
                select one of our 5 specialist divisions below to customize your
                WhatsApp booking request.
              </p>
            </div>
            <Link
              href="/book"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-bold text-white shadow-sm hover:bg-blue-800"
            >
              <span>Open Step-by-Step Wizard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        <ServicesDirectory />
      </section>
    </div>
  );
}
