import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { TOTAL_SUB_SERVICES } from "@/data/services";
import { BookingWizard } from "@/components/BookingWizard";

export const metadata: Metadata = {
  title: "Book Automotive or DMV Service Online in New Jersey",
  description: `Schedule your automotive service or NJ DMV paperwork request online with ${BUSINESS.name}. Choose from ${TOTAL_SUB_SERVICES} services across 5 divisions and confirm straight via WhatsApp (${BUSINESS.phoneDisplay}).`,
  alternates: {
    canonical: "/book",
  },
};

export default function BookPage() {
  return (
    <div className="pb-24 md:pb-16">
      <section className="bg-grid-slate border-b border-slate-200 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500"
          >
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-blue-700">Online Booking</span>
          </nav>

          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            All-In-One Booking Wizard
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Book Your Service in 3 Simple Steps
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Choose a division, select one or multiple services, and enter your
            contact details to send your structured request directly to{" "}
            {BUSINESS.name} on WhatsApp.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-10">
        <BookingWizard />
      </section>
    </div>
  );
}
