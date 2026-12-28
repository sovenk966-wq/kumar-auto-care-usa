import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { ContactWhatsAppForm } from "@/components/ContactWhatsAppForm";
import { NewJerseyMapCard } from "@/components/NewJerseyMapCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Contact & Service Location: New Jersey, USA | Home Auto Service",
  description: `Contact ${BUSINESS.name} — Service Location: New Jersey, USA (Home & Mobile Service across all 21 NJ counties). Call or WhatsApp ${BUSINESS.phoneDisplay}, or email ${BUSINESS.email}.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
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
            <span className="text-blue-700">Contact</span>
          </nav>

          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Service Location: New Jersey, USA · Home &amp; Mobile Care
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Contact {BUSINESS.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Location: <strong>New Jersey, USA</strong> — reach out anytime by
            phone, WhatsApp, or email for at-home mobile auto service, DMV
            documentation help, and estimates.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        {/* 3 Structured Contact Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="group flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Call Directly
              </span>
              <span className="mt-0.5 block font-display text-xl font-extrabold text-slate-950">
                {BUSINESS.phoneDisplay}
              </span>
              <span className="mt-1 block text-xs font-bold text-blue-700">
                Tap to dial →
              </span>
            </div>
          </a>

          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4 rounded-3xl border border-blue-200 bg-blue-50/50 p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:bg-white hover:shadow-md"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-white">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                WhatsApp Messaging
              </span>
              <span className="mt-0.5 block font-display text-xl font-extrabold text-slate-950">
                {BUSINESS.phoneDisplay}
              </span>
              <span className="mt-1 block text-xs font-bold text-blue-700">
                Fastest response →
              </span>
            </div>
          </a>

          <a
            href={`mailto:${BUSINESS.email}`}
            className="group flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
              <Mail className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Email Support
              </span>
              <span className="mt-0.5 block break-all font-display text-base font-extrabold text-slate-950 sm:text-lg">
                {BUSINESS.email}
              </span>
              <span className="mt-1 block text-xs font-bold text-blue-700">
                Send an email →
              </span>
            </div>
          </a>
        </div>

        {/* Visual New Jersey, USA Location Map Card */}
        <div className="mt-8">
          <NewJerseyMapCard compact />
        </div>

        {/* Form + Hours Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold text-slate-950">
              Send a Direct Inquiry
            </h2>
            <p className="mb-6 mt-1.5 text-sm text-slate-600">
              Complete the form below to route your message directly via
              WhatsApp or email.
            </p>
            <ContactWhatsAppForm />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl bg-[#0B1220] p-6 text-white sm:p-8">
              <h3 className="font-display text-xl font-extrabold">
                Service Area &amp; Business Hours
              </h3>
              <ul className="mt-5 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      Coverage Area
                    </span>
                    <span className="mt-0.5 block text-base font-semibold text-white">
                      {BUSINESS.serviceArea} (All 21 Counties)
                    </span>
                    <Link
                      href="/service-areas"
                      className="mt-1 inline-block text-xs font-bold text-blue-400 hover:underline"
                    >
                      View all counties &amp; cities served →
                    </Link>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                  <div className="w-full">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      Hours of Operation
                    </span>
                    <div className="mt-2 space-y-2">
                      {BUSINESS.hours.map((entry) => (
                        <div
                          key={entry.days}
                          className="flex items-center justify-between border-b border-white/10 pb-2 text-sm last:border-b-0 last:pb-0"
                        >
                          <span className="text-slate-300">{entry.days}</span>
                          <span
                            className={`font-bold ${
                              entry.isClosed
                                ? "text-slate-400"
                                : "text-white"
                            }`}
                          >
                            {entry.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
              <h3 className="font-display text-lg font-extrabold text-slate-950">
                Ready to select exact services?
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Use our step-by-step online booking wizard to select multiple
                services and send them formatted to WhatsApp.
              </p>
              <Link
                href="/book"
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-blue-700 px-4 text-sm font-bold text-white transition-colors hover:bg-blue-800"
              >
                Open Online Booking Wizard →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
