import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${BUSINESS.name} (${BUSINESS.domain}) detailing how customer contact and vehicle booking details are handled and protected.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: `When you use the ${BUSINESS.name} website (${BUSINESS.domain}) to select automotive or DMV services, prepare a WhatsApp booking request, or contact us via phone or email, you may voluntarily provide your name, phone number, email address, vehicle year/make/model, preferred appointment timing, and service notes. We also receive standard non-identifying web server logs (such as browser type, device viewport, and referring pages) used solely to maintain site security and performance.`,
  },
  {
    title: "2. How Your Booking & Contact Information Is Used",
    body: "We use the information you share strictly to: (a) respond to your inquiries and prepare accurate estimates, (b) schedule and fulfill requested automotive, auto glass, car key, vehicle sales/financing, or New Jersey DMV paperwork services, (c) coordinate insurance claims when requested by you, and (d) communicate service status updates.",
  },
  {
    title: "3. WhatsApp & Third-Party Communications",
    body: `Our online booking workflow formats your selected services and opens WhatsApp (operated by WhatsApp LLC / Meta Platforms, Inc.) at ${BUSINESS.phoneDisplay} only when you click the submit button. Messages sent through WhatsApp are governed by WhatsApp's own end-to-end encryption and privacy terms. Similarly, clicking external links to Facebook or Instagram is subject to those platforms' privacy policies.`,
  },
  {
    title: "4. Data Sharing & No Sale of Personal Information",
    body: `${BUSINESS.name} does NOT sell, rent, or trade your personal information or phone number to third-party marketers. Information is shared only when directly required to complete a service you explicitly authorize — such as submitting documentation for New Jersey DMV/MVC processing, vehicle financing applications with lending partners, or approved insurance claim coordination.`,
  },
  {
    title: "5. Cookies & Website Storage",
    body: "Our website is designed to operate without intrusive advertising trackers. Basic functional browser storage may be used temporarily during your session so you can select services cleanly before continuing to WhatsApp or email.",
  },
  {
    title: "6. New Jersey & U.S. Consumer Privacy Rights",
    body: `You may request access to, correction of, or deletion of any contact records you have shared with ${BUSINESS.name} at any time by contacting us at ${BUSINESS.email} or calling ${BUSINESS.phoneDisplay}.`,
  },
  {
    title: "7. Contact Us About Privacy",
    body: `For any privacy-related questions regarding ${BUSINESS.name} (${BUSINESS.serviceArea}), please email ${BUSINESS.email} or call ${BUSINESS.phoneDisplay} during business hours (${BUSINESS.hoursCompact}).`,
  },
];

export default function PrivacyPolicyPage() {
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
            <span className="text-blue-700">Privacy Policy</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Last Updated: 2026</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            How {BUSINESS.name} protects and handles information shared through{" "}
            {BUSINESS.domain}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-4 px-4 pt-10 sm:px-6 lg:px-8">
        {SECTIONS.map((sec) => (
          <article
            key={sec.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
          >
            <h2 className="font-display text-lg font-extrabold text-slate-950">
              {sec.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {sec.body}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
