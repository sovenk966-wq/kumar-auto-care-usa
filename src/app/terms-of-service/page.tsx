import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, FileText } from "lucide-react";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing website use, online WhatsApp service requests, estimates, and automotive/DMV services provided by ${BUSINESS.name} in New Jersey.`,
  alternates: {
    canonical: "/terms-of-service",
  },
};

const TERMS = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing or using ${BUSINESS.domain}, operated by ${BUSINESS.name}, you agree to these Terms of Service. If you do not agree with any part of these terms, please discontinue use of the website.`,
  },
  {
    title: "2. Online Service Requests & Appointments",
    body: `Selecting services on our website and submitting a request via WhatsApp (${BUSINESS.phoneDisplay}), phone, or email constitutes an inquiry for service or an appointment request — not a binding contract or guaranteed time slot until confirmed directly by a ${BUSINESS.name} representative.`,
  },
  {
    title: "3. Estimates, Inspections & Vehicle Repairs",
    body: "Initial quotes provided over phone or WhatsApp are preliminary estimates based on customer-supplied descriptions. Final pricing for Auto Body & Paint, Auto Glass & ADAS Calibration, Car Key Making, or mechanical work is confirmed upon physical inspection of the vehicle and customer authorization prior to work beginning.",
  },
  {
    title: "4. DMV Paperwork & Customer Documentation",
    body: "For New Jersey DMV paperwork services (registrations, title transfers, out-of-state transfers, duplicate titles, and license plates), customers are responsible for providing accurate, truthful, and legally valid ownership and identification documents, as well as any applicable state government title, registration, or tax fees.",
  },
  {
    title: "5. Vehicle Sales, Trade-Ins & Financing",
    body: "Pre-owned vehicle availability, trade-in valuations, extended warranty terms, and third-party lender financing rates or approvals are subject to vehicle inspection, credit/lender underwriting criteria, and signed buyer/finance agreements.",
  },
  {
    title: "6. Intellectual Property",
    body: `All text, branding, graphics, photography, and code on ${BUSINESS.domain} are the property of ${BUSINESS.name} or its licensors and may not be copied or redistributed without prior written consent.`,
  },
  {
    title: "7. Governing Law",
    body: `These Terms of Service are governed by and construed in accordance with the laws of the State of New Jersey, United States. For questions, contact ${BUSINESS.email} or ${BUSINESS.phoneDisplay}.`,
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="pb-24 md:pb-16">
      <section className="bg-grid-slate border-b border-slate-200 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500"
          >
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-blue-700">Terms of Service</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <FileText className="h-3.5 w-3.5" />
            <span>Effective: 2026 · State of New Jersey</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Standard terms governing online inquiries, estimates, and automotive
            services at {BUSINESS.name}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-4 px-4 pt-10 sm:px-6 lg:px-8">
        {TERMS.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
          >
            <h2 className="font-display text-lg font-extrabold text-slate-950">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {item.body}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
