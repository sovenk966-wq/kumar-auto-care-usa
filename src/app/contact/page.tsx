import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { ContactWhatsAppForm } from "@/components/ContactWhatsAppForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Contact Us — Call, WhatsApp or Email",
  description: `Reach ${BUSINESS.name} in ${BUSINESS.serviceArea}. Call or WhatsApp ${BUSINESS.phoneDisplay}, or email ${BUSINESS.email}. Hours: ${BUSINESS.hoursCompact}.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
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
            <span className="text-amber-400">Contact</span>
          </nav>

          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We&apos;re here to help — reach out anytime by phone, WhatsApp, or
            email for service information and appointments.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        {/* Direct Contact Action Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Call Us Directly
              </span>
              <span className="mt-0.5 block font-display text-xl font-extrabold text-slate-950">
                {BUSINESS.phoneDisplay}
              </span>
              <span className="mt-1 block text-xs text-red-600 font-semibold">
                Tap to call →
              </span>
            </div>
          </a>

          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-4 rounded-2xl border border-green-200 bg-green-50/70 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-green-400 hover:shadow-md"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-green-700">
                WhatsApp Chat
              </span>
              <span className="mt-0.5 block font-display text-xl font-extrabold text-green-950">
                {BUSINESS.phoneDisplay}
              </span>
              <span className="mt-1 block text-xs font-semibold text-green-700">
                Fastest response →
              </span>
            </div>
          </a>

          <a
            href={`mailto:${BUSINESS.email}`}
            className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-white">
              <Mail className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Email Address
              </span>
              <span className="mt-0.5 block break-all font-display text-base font-extrabold text-slate-950 sm:text-lg">
                {BUSINESS.email}
              </span>
              <span className="mt-1 block text-xs font-semibold text-amber-700">
                Tap to email →
              </span>
            </div>
          </a>
        </div>

        {/* Form + Info Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold text-slate-950">
              Get in Touch
            </h2>
            <p className="mt-1.5 mb-6 text-sm text-slate-600">
              Fill out the form below to send your message straight to our
              WhatsApp or email.
            </p>
            <ContactWhatsAppForm />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl bg-[#0B0F17] p-6 text-white sm:p-8">
              <h3 className="font-display text-xl font-extrabold">
                Location &amp; Business Hours
              </h3>
              <ul className="mt-5 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      Service Area
                    </span>
                    <span className="mt-0.5 block text-base font-semibold text-white">
                      {BUSINESS.serviceArea}
                    </span>
                    <span className="mt-1 block text-xs text-slate-400">
                      Please call or WhatsApp for service details and
                      appointments.
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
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
                              entry.isClosed ? "text-red-400" : "text-white"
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

            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg font-extrabold text-slate-950">
                Want to book a specific service?
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Browse our service categories to select exact sub-services and
                send them formatted directly to WhatsApp.
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-red-600 px-4 text-sm font-bold text-white transition-colors hover:bg-red-700"
              >
                Choose Service Category →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
