import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "About Us — 20+ Years Serving New Jersey Drivers",
  description: `${BUSINESS.aboutParagraphs[0]} Over ${BUSINESS.yearsExperience} years of automotive service experience across all 21 New Jersey counties.`,
  alternates: {
    canonical: "/about",
  },
};

function ValueIcon({
  name,
}: {
  name: "shield" | "award" | "sparkles" | "users";
}) {
  const cls = "h-5 w-5 text-blue-700";
  switch (name) {
    case "shield":
      return <ShieldCheck className={cls} />;
    case "award":
      return <Award className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "users":
      return <Users className={cls} />;
  }
}

export default function AboutPage() {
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
            <span className="text-blue-700">About Us</span>
          </nav>

          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            {BUSINESS.aboutSubtitle}
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            About {BUSINESS.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Over {BUSINESS.yearsExperience} years of honest, high-craft
            automotive and DMV solutions for New Jersey drivers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Mission Story Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
            <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-900">
              <Image
                src="/images/hero-auto-care.jpg"
                alt="Kumar Auto Care USA modern automotive studio in New Jersey"
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
            </div>

            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Transparent communication &amp; dependable workmanship.
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {BUSINESS.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                We welcome all makes and models — domestic, foreign, luxury, and
                commercial vehicles — including sedans, SUVs, pickup trucks, and
                vans. From NJ DMV title and registration assistance to pre-owned
                vehicle financing, showroom paint restoration, ADAS-calibrated
                auto glass, and laser key programming, we bring every service
                together under one roof.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-bold text-white shadow-sm hover:bg-blue-800"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>WhatsApp {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-slate-900 hover:border-blue-300"
              >
                <Phone className="h-4 w-4 text-blue-700" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Info Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="grid grid-cols-2 gap-3.5">
              {BUSINESS.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-800 bg-[#0B1220] p-5 text-white"
                >
                  <span className="font-display text-3xl font-extrabold text-blue-400">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-slate-300">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
              <h3 className="font-display text-lg font-extrabold text-slate-950">
                Service Area &amp; Operating Hours
              </h3>
              <ul className="mt-4 space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                  <div>
                    <strong className="block text-slate-950">
                      Statewide Service Area
                    </strong>
                    <span>{BUSINESS.serviceArea} (All 21 Counties)</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                  <div className="w-full space-y-1.5">
                    {BUSINESS.hours.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex items-center justify-between border-b border-slate-100 pb-1.5 last:border-b-0 last:pb-0"
                      >
                        <span className="font-semibold text-slate-900">
                          {entry.days}
                        </span>
                        <span className="font-semibold text-slate-600">
                          {entry.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4 Core Values Cards */}
        <div className="mt-14">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              Our Core Values
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Principles behind every vehicle we touch
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS.coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50">
                  <ValueIcon name={value.icon} />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-slate-950">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* All 5 Divisions Links Card */}
        <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-slate-950">
            Explore our 5 automotive divisions
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/services/${category.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-bold text-slate-900 transition-all hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
              >
                <span>{category.name}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
