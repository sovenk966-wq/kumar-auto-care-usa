import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Phone,
} from "lucide-react";
import { BUSINESS, NJ_REGIONS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import { LOCAL_AREA_HUBS } from "@/data/areas";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { CategoryIcon } from "@/components/CategoryIcon";
import { NewJerseyMapCard } from "@/components/NewJerseyMapCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "New Jersey Service Areas — All 21 NJ Counties Served",
  description: `${BUSINESS.name} serves drivers across all 21 counties in Central, Northern, and Southern New Jersey — including Edison, Newark, Jersey City, Woodbridge, Trenton, Toms River, and Cherry Hill.`,
  alternates: {
    canonical: "/service-areas",
  },
};

export default function ServiceAreasPage() {
  const areaSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${BUSINESS.name} — New Jersey Statewide Automotive & DMV Services`,
    provider: {
      "@type": "AutoRepair",
      name: BUSINESS.name,
      telephone: BUSINESS.phoneTel,
      email: BUSINESS.email,
    },
    areaServed: NJ_REGIONS.flatMap((r) =>
      r.counties.map((county) => ({
        "@type": "AdministrativeArea",
        name: `${county}, New Jersey`,
      }))
    ),
  };

  return (
    <div className="pb-24 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areaSchema) }}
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
            <span className="text-blue-700">New Jersey Service Areas</span>
          </nav>

          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            21 New Jersey Counties Covered
          </span>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            New Jersey Automotive &amp; DMV Service Coverage
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            With over {BUSINESS.yearsExperience} years of experience in the
            Garden State, {BUSINESS.name} proudly assists drivers across
            Central, Northern, and Southern New Jersey — including mobile auto
            glass service and statewide DMV paperwork assistance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        {/* Visual Location: New Jersey, USA Map Card */}
        <NewJerseyMapCard compact />

        {/* 6 Dedicated NJ Regional Hub Landing Pages */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Dedicated Regional Service Hubs
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-950">
            Select Your New Jersey Area
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Explore local service availability, commuter highway coverage, and
            most-requested DMV &amp; auto services near you.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {LOCAL_AREA_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/service-areas/${hub.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    {hub.regionLabel}
                  </span>
                  <h3 className="mt-1 font-display text-base font-extrabold text-slate-950 group-hover:text-blue-700">
                    {hub.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {hub.metaDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                  <span>View Local Hub</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Regional Coverage Cards */}
        {NJ_REGIONS.map((region) => (
          <div
            key={region.region}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{region.counties.length} NJ Counties</span>
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-950">
                  {region.region}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{region.tagline}</p>
              </div>
              <Link
                href="/book"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 text-xs font-bold text-white hover:bg-blue-800 sm:text-sm"
              >
                <span>Book in {region.region}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                  Counties Served
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {region.counties.map((county) => (
                    <li
                      key={county}
                      className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-700" />
                      <span>{county}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                  Major Cities &amp; Communities
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {region.majorAreas.map((city) => (
                    <span
                      key={city}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs"
                    >
                      {city}, NJ
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Available Services Across NJ */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Available Statewide
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-950">
            Services Available for New Jersey Drivers
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-700 group-hover:bg-blue-700 group-hover:text-white">
                    <CategoryIcon name={cat.iconName} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display text-sm font-extrabold text-slate-950 group-hover:text-blue-700">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {cat.services.length} services
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                  <span>Select Service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Contact Banner Card */}
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#0B1220] p-7 text-white sm:p-9 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-extrabold">
              Need mobile auto glass or DMV help anywhere in New Jersey?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Message us on WhatsApp or call {BUSINESS.phoneDisplay} to confirm
              scheduling for your area.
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
              <span>WhatsApp {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-slate-950"
            >
              <Phone className="h-4 w-4 text-blue-700" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
