import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Car,
  CheckCircle2,
  Clock,
  FileCheck2,
  Home,
  KeyRound,
  ListChecks,
  Mail,
  MapPin,
  MousePointerClick,
  Phone,
  ShieldCheck,
  SprayCan,
} from "lucide-react";
import { BUSINESS, FAQS, HOME_SERVICES_OFFERED, NJ_REGIONS } from "@/data/business";
import { SERVICE_CATEGORIES, TOTAL_SUB_SERVICES } from "@/data/services";
import { LOCAL_AREA_HUBS } from "@/data/areas";
import { BLOG_POSTS } from "@/data/blog";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { ServiceCategoryCard } from "@/components/ServiceCategoryCard";
import { HeroQuickBookCard } from "@/components/HeroQuickBookCard";
import { QuickBookingLauncher } from "@/components/QuickBookingLauncher";
import { NewJerseyMapCard } from "@/components/NewJerseyMapCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const featuredCategories = SERVICE_CATEGORIES.slice(0, 2);
  const secondaryCategories = SERVICE_CATEGORIES.slice(2);

  return (
    <div className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* SECTION 1: EXECUTIVE SPLIT BENTO HERO */}
      <section className="bg-grid-slate border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Value Proposition + KPI Cards */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-extrabold tracking-wide text-blue-700 shadow-2xs">
                  <MapPin className="h-3.5 w-3.5 text-blue-700" />
                  <span>Location: New Jersey, USA</span>
                </span>
                <Link
                  href="/home-service"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold tracking-wide text-slate-800 shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-700"
                >
                  <Home className="h-3.5 w-3.5 text-blue-700" />
                  <span>Home &amp; Mobile Service Available</span>
                </Link>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl lg:text-[50px]">
                New Jersey, USA&apos;s Complete{" "}
                <span className="text-blue-700">Auto Care, Home Service</span>{" "}
                &amp; DMV Center.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Serving drivers across <strong>New Jersey, USA</strong> with
                at-home &amp; mobile windshield replacement, mobile car key
                making &amp; lockouts, NJ DMV paperwork, Auto Body &amp; Paint,
                and Buy · Sell · Trade · Finance — book online via WhatsApp in
                60 seconds.
              </p>

              {/* Quick Trust Pill Row */}
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Location: New Jersey, USA",
                  "At-Home & Mobile Dispatch",
                  "Direct Insurance Claims",
                  "All Makes & Models",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-700" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              {/* Primary Call + Service + WhatsApp Actions (Call #1 for US Leads) */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-blue-700 px-6 text-base font-extrabold text-white shadow-lg shadow-blue-900/20 transition-all hover:bg-blue-800 active:scale-[0.98]"
                >
                  <Phone className="h-5 w-5 shrink-0" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href="#services"
                  className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-[#0B1220] px-6 text-base font-extrabold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.98]"
                >
                  <span>Select a Service</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </a>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 text-base font-extrabold text-slate-950 shadow-2xs transition-all hover:border-blue-300 hover:bg-blue-50/40 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-5 w-5 text-blue-700" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* 4 Structured KPI Mini-Cards */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {BUSINESS.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-2xs"
                  >
                    <span className="font-display text-2xl font-extrabold text-slate-950">
                      {item.value}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-semibold leading-snug text-slate-500">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Framed Editorial Photo Card + Interactive Quick-Book Card */}
            <div className="space-y-4 lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#0B1220] p-2.5 shadow-xl shadow-slate-900/10">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/hero-auto-care.jpg"
                    alt="Modern spotless New Jersey automotive care studio featuring luxury SUV and sedan"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0B1220]/90 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                      <MapPin className="h-4 w-4 text-blue-400" />
                      <span>Service Location: New Jersey, USA</span>
                    </span>
                    <a
                      href={`tel:${BUSINESS.phoneTel}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-1.5 text-xs font-extrabold text-slate-950 shadow-xs"
                    >
                      <Phone className="h-3.5 w-3.5 text-blue-700" />
                      <span>{BUSINESS.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>

              <HeroQuickBookCard />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 3-STEP CONNECTED BOOKING PROCESS CARDS */}
      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-700">
                How Online Booking Works
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Three simple steps from selection to WhatsApp confirmation
              </h2>
            </div>
            <Link
              href="/book"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:underline"
            >
              <span>Launch Full Booking Wizard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                step: "Step 01",
                title: "Click Any Service Division",
                desc: "Open DMV Services, Buy · Sell · Trade · Finance, Auto Body & Paint, Auto Glass, or Car Key Making.",
                meta: "5 dedicated service hubs",
                icon: <MousePointerClick className="h-5 w-5 text-blue-700" />,
              },
              {
                step: "Step 02",
                title: "Check Specific Services & Info",
                desc: "Select one or multiple services inside that division and enter your name, phone number, and vehicle.",
                meta: `${TOTAL_SUB_SERVICES} individual options`,
                icon: <ListChecks className="h-5 w-5 text-blue-700" />,
              },
              {
                step: "Step 03",
                title: "Continue Straight to WhatsApp",
                desc: "Your complete request opens pre-formatted in WhatsApp directly to our team at 848-283-1221.",
                meta: "No login or upfront payment",
                icon: <WhatsAppIcon className="h-5 w-5 text-blue-700" />,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-blue-200 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-100 bg-white shadow-2xs">
                      {item.icon}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-700">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-200/80 pt-3 text-xs font-bold text-slate-500">
                  {item.meta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: ALL 5 SERVICE DIVISIONS SHOWCASE */}
      <section
        id="services"
        className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              Our 5 Specialist Divisions
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Select a category card to view &amp; book services
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Every card below opens a dedicated service catalog where you can
              check multiple options and submit your request directly on
              WhatsApp.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-700"
          >
            <span>Search All {TOTAL_SUB_SERVICES} Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 2 Featured Wide Cards + 3 Cards Row */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredCategories.map((category, idx) => (
            <ServiceCategoryCard
              key={category.slug}
              category={category}
              index={idx}
              featured
            />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondaryCategories.map((category, idx) => (
            <ServiceCategoryCard
              key={category.slug}
              category={category}
              index={idx + 2}
            />
          ))}
        </div>

        {/* Interactive Service Matrix Card */}
        <div className="mt-14">
          <QuickBookingLauncher />
        </div>
      </section>

      {/* SECTION 4: 6-CARD ASYMMETRIC "WHY KUMAR AUTO CARE" BENTO GRID */}
      <section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              Why Drivers Trust {BUSINESS.name}
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Built on 20+ years of New Jersey automotive excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
            {/* Bento Card 1: Dark Navy Anchor (3 cols) */}
            <div className="bg-grid-navy flex flex-col justify-between rounded-3xl bg-[#0B1220] p-7 text-white md:col-span-3">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-300">
                  <Award className="h-3.5 w-3.5" />
                  <span>20+ Years in New Jersey</span>
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold leading-snug">
                  One trusted destination for every vehicle make &amp; model.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {BUSINESS.aboutParagraphs[0]}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {["Domestic", "Foreign", "Luxury", "Commercial", "SUVs & Trucks"].map(
                  (type) => (
                    <span
                      key={type}
                      className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-200"
                    >
                      {type}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Bento Card 2: NJ DMV (3 cols) */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 md:col-span-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-700 text-white">
                    <FileCheck2 className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-100">
                    Zero DMV Lines
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-slate-950">
                  Fast, Accurate NJ DMV Paperwork
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Skip confusing forms and long agency waits. We process title
                  transfers, new &amp; used registrations, out-of-state NJ
                  transfers, duplicate titles, and license plates accurately.
                </p>
              </div>
              <div className="mt-6 border-t border-slate-200 pt-4">
                <Link
                  href="/services/dmv-services"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:underline"
                >
                  <span>Explore 10 NJ DMV Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Bento Card 3: Collision & Insurance (2 cols) */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs md:col-span-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
                <SprayCan className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-extrabold text-slate-950">
                Showroom Paint &amp; Insurance Claims
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Computer-matched refinishing, collision restoration, dent
                removal, free estimates, and direct coordination with your
                insurance carrier.
              </p>
            </div>

            {/* Bento Card 4: Auto Glass & ADAS (2 cols) */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs md:col-span-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-extrabold text-slate-950">
                Mobile Glass &amp; ADAS Calibration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Under-30-minute windshield chip repairs, OEM glass replacements,
                ADAS safety camera recalibration, and mobile service at your
                home or office.
              </p>
            </div>

            {/* Bento Card 5: Smart Keys & Sales/Finance (2 cols) */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs md:col-span-2">
              <div className="flex items-center gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
                  <KeyRound className="h-5 w-5" />
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
                  <Car className="h-5 w-5" />
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold text-slate-950">
                Smart Keys &amp; Flexible Auto Finance
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Laser key cutting, push-to-start fobs &amp; lockout help — plus
                inspected vehicles, trade-ins, history reports, and all-credit
                financing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: AT-HOME & MOBILE AUTO SERVICE + NEW JERSEY, USA LOCATION MAP */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              <Home className="h-3.5 w-3.5" />
              <span>At-Home &amp; Mobile Auto Service · New Jersey, USA</span>
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              We come to your home or office across New Jersey, USA
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Need mobile windshield replacement in your driveway, on-site car
              key making &amp; lockout rescue, or from-home NJ DMV paperwork
              help? Book doorstep service across all 21 counties in New Jersey,
              USA.
            </p>
          </div>
          <Link
            href="/home-service"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white shadow-2xs transition-colors hover:bg-blue-800"
          >
            <span>Explore Home Service</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Top 3 Doorstep / Home Service Cards */}
        <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {HOME_SERVICES_OFFERED.slice(0, 3).map((hs) => (
            <Link
              key={hs.title}
              href={`/services/${hs.categorySlug}#booking-flow`}
              className="group flex flex-col justify-between rounded-3xl border border-blue-100 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold text-blue-700">
                  <Home className="h-3 w-3" />
                  <span>{hs.badge}</span>
                </span>
                <h3 className="mt-3.5 font-display text-lg font-extrabold text-slate-950 group-hover:text-blue-700">
                  {hs.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {hs.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 border-t border-slate-100 pt-3.5 text-xs font-extrabold text-blue-700">
                <span>Book Home Service in NJ</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        {/* Interactive Location: New Jersey, USA Map Card */}
        <div className="mb-10">
          <NewJerseyMapCard compact />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {NJ_REGIONS.map((region) => (
            <div
              key={region.region}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{region.counties.length} Counties</span>
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold text-slate-950">
                  {region.region}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {region.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {region.majorAreas.slice(0, 8).map((city) => (
                    <span
                      key={city}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {city}, NJ
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3.5">
                <Link
                  href="/service-areas"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
                >
                  <span>See all {region.region} counties</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        {/* 6 Dedicated Local Hub Links */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LOCAL_AREA_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/service-areas/${hub.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-xs font-bold text-slate-900 shadow-2xs transition-all hover:border-blue-300 hover:text-blue-700 sm:text-sm"
            >
              <span>{hub.name}</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-blue-700 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>

        {/* Latest NJ Auto & DMV Guides Preview */}
        <div className="mt-14">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                New Jersey Auto &amp; DMV Guides
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Helpful checklists for Garden State drivers
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:underline"
            >
              <span>View All {BLOG_POSTS.length} Guides</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700">
                    {post.categoryName}
                  </span>
                  <h3 className="mt-3.5 font-display text-lg font-extrabold leading-snug text-slate-950 group-hover:text-blue-700">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {post.excerpt}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-center text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
              Frequently Asked Questions
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Clear answers before you book
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Have additional questions? Visit our{" "}
              <Link href="/faq" className="font-bold text-blue-700 hover:underline">
                complete 18-question FAQ hub
              </Link>{" "}
              or message us directly.
            </p>
          </div>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* SECTION 7: EXECUTIVE NAVY FINAL CTA CARD */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="bg-grid-navy relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0B1220] p-8 text-white shadow-2xl shadow-slate-950/20 sm:p-12 lg:p-14">
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
                Ready to Schedule Your Service?
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Connect with {BUSINESS.name} today.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Honest recommendations, experienced technicians, and fast
                WhatsApp booking across New Jersey.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 text-sm font-extrabold text-white shadow-lg transition-all hover:bg-blue-500"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>WhatsApp {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex min-h-[52px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-2xl bg-white px-6 text-sm font-extrabold text-slate-950 shadow-lg transition-all hover:bg-slate-100"
              >
                <Phone className="h-4.5 w-4.5 shrink-0 text-blue-700" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs font-medium text-slate-300 sm:text-sm">
            <a
              href={`mailto:${BUSINESS.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail className="h-4 w-4 text-blue-400" />
              <span>{BUSINESS.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-blue-400" />
              <span>{BUSINESS.hoursCompact}</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
