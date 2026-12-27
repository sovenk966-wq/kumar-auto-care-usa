import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { TOTAL_SUB_SERVICES } from "@/data/services";
import { ServicesDirectory } from "@/components/ServicesDirectory";

export const metadata: Metadata = {
  title: "All Automotive Services in New Jersey",
  description: `Browse all ${TOTAL_SUB_SERVICES} automotive services at ${BUSINESS.name}: NJ DMV Services, Buy · Sell · Trade · Finance, Auto Body & Paint, Auto Glass, and Car Key Making.`,
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="pb-24 md:pb-16">
      <section className="bg-[#0B0F17] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-400"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-amber-400">All Services</span>
          </nav>

          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Complete New Jersey Auto Services
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Choose any category or search for a specific service below. You can
            select multiple services inside each category and send your booking
            request straight to our WhatsApp.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        <ServicesDirectory />
      </section>
    </div>
  );
}
