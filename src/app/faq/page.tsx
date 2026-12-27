import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { BUSINESS, CATEGORIZED_FAQS } from "@/data/business";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — NJ DMV, Auto Body, Glass & Keys",
  description: `Answers to common questions about ${BUSINESS.name}'s New Jersey DMV paperwork services, collision & paint matching, OEM auto glass & ADAS calibration, smart car keys, and vehicle financing.`,
  alternates: {
    canonical: "/faq",
  },
};

export default function FaqPage() {
  const allFaqs = CATEGORIZED_FAQS.flatMap((group) => group.items);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="pb-24 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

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
            <span className="text-blue-700">FAQ</span>
          </nav>

          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Knowledge Base &amp; Help Center
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Everything you need to know about our New Jersey DMV services,
            pre-owned car financing, collision &amp; paint work, auto glass, and
            smart key programming.
          </p>

          {/* Jump Links */}
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIZED_FAQS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                {group.category}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        {CATEGORIZED_FAQS.map((group) => (
          <div
            key={group.id}
            id={group.id}
            className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8"
          >
            <div className="mb-5 border-b border-slate-100 pb-4">
              <h2 className="font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
                {group.category}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{group.subtitle}</p>
            </div>
            <FaqAccordion items={group.items} />
          </div>
        ))}

        {/* Still Have Questions Card */}
        <div className="flex flex-col justify-between gap-5 rounded-3xl bg-[#0B1220] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="font-display text-2xl font-extrabold">
              Still have a question about your vehicle?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Send us a quick message on WhatsApp or start an online service
              request.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white hover:bg-blue-500"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>Ask on WhatsApp</span>
            </a>
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-slate-950"
            >
              <span>Book a Service</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
