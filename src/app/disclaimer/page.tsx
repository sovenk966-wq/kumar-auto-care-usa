import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Info } from "lucide-react";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Service & DMV Disclaimer",
  description: `Important consumer disclosures regarding independent New Jersey DMV paperwork assistance, insurance claim coordination, and automotive services at ${BUSINESS.name}.`,
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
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
            <span className="text-blue-700">Disclaimer</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <Info className="h-3.5 w-3.5" />
            <span>Consumer Transparency Notice</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Service &amp; DMV Disclaimer
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Clear disclosures for New Jersey drivers using {BUSINESS.name}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-4 px-4 pt-10 sm:px-6 lg:px-8">
        <article className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
          <h2 className="font-display text-lg font-extrabold text-slate-950">
            Independent DMV Paperwork Assistance Disclosure
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
            <strong>{BUSINESS.name}</strong> ({BUSINESS.njName}) is a privately
            owned, independent automotive service and DMV documentation
            assistance business operating in New Jersey. We are{" "}
            <strong>not</strong> affiliated with, endorsed by, or an official
            branch of the State of New Jersey, the New Jersey Motor Vehicle
            Commission (NJ MVC), or any government agency. Official state forms
            and direct government services can always be accessed directly
            through the official NJ MVC. Our service charges cover convenient,
            professional preparation and processing assistance in addition to
            any statutory state fees.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
          <h2 className="font-display text-lg font-extrabold text-slate-950">
            Insurance Coverage &amp; Deductible Disclosure
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            While {BUSINESS.name} works with major insurance providers to assist
            with Auto Body &amp; Paint and Auto Glass claims, final claim
            approval, out-of-pocket costs, and deductible waivers are determined
            solely by your individual insurance policy and carrier.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
          <h2 className="font-display text-lg font-extrabold text-slate-950">
            Third-Party Trademarks
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            References to vehicle types, OEM glass, smart key systems, or
            third-party platforms (such as WhatsApp, Facebook, or Instagram) are
            for descriptive service compatibility purposes only. All trademarks
            belong to their respective owners.
          </p>
        </article>
      </section>
    </div>
  );
}
