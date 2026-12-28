import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS,
  HOME_SERVICES_OFFERED,
  NJ_REGIONS,
} from "@/data/business";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { NewJerseyMapCard } from "@/components/NewJerseyMapCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title:
    "Home & Mobile Auto Service in New Jersey, USA | Doorstep Glass, Keys & DMV",
  description:
    "Book convenient at-home and mobile automotive services anywhere in New Jersey, USA with Kumar Auto Care USA. Doorstep windshield repair & replacement, mobile car key making & lockouts, NJ DMV paperwork assistance, and remote estimates. Call or WhatsApp 848-283-1221.",
  keywords: [
    "home auto service New Jersey USA",
    "mobile auto service New Jersey",
    "doorstep car service NJ",
    "mobile windshield replacement at home NJ",
    "mobile car key making at home New Jersey",
    "at home key fob programming NJ",
    "New Jersey USA auto care location",
    "NJ DMV paperwork help from home",
  ],
  alternates: {
    canonical: "/home-service",
  },
  openGraph: {
    title: "Home & Mobile Auto Service — Location: New Jersey, USA",
    description:
      "We bring professional auto glass, car key programming, lockout help, DMV paperwork support, and vehicle evaluations to drivers across New Jersey, USA.",
    url: `${BUSINESS.domain}/home-service`,
    images: [
      {
        url: "/images/service-auto-glass.jpg",
        width: 1200,
        height: 900,
        alt: "Kumar Auto Care USA — Mobile and Home Auto Service in New Jersey, USA",
      },
    ],
  },
};

const HOME_SERVICE_FAQS = [
  {
    question: "Where in New Jersey, USA do you offer Home & Mobile Auto Service?",
    answer:
      "Kumar Auto Care USA serves drivers across all 21 counties in New Jersey, USA — including Central NJ (Edison, Woodbridge, New Brunswick, Piscataway, Old Bridge, Princeton, Trenton), North NJ (Newark, Jersey City, Hoboken, Elizabeth, Hackensack, Paterson), and South NJ (Cherry Hill, Mount Laurel, Toms River, Freehold, Camden). Simply share your NJ city or ZIP code when booking on WhatsApp at 848-283-1221.",
  },
  {
    question: "Which automotive services can be done directly at my home or office in NJ?",
    answer:
      "Our most popular on-site doorstep services across New Jersey, USA include Mobile Windshield Chip Repair & Full OEM Auto Glass Replacement, Mobile Car Key Cutting, Transponder & Smart Key Fob Programming, Emergency Vehicle Lockout Assistance, Broken Key Extraction, Remote NJ DMV Paperwork Preparation, Free Remote Auto Body Estimates, and Vehicle Buy/Sell/Trade Appraisals.",
  },
  {
    question: "How do I book Home / Doorstep Service in New Jersey, USA?",
    answer:
      "Choose any service division on kumarautocareusa.com (or open /book), select the service(s) you need, keep 'Home / Mobile Service (At My NJ Location)' selected, enter your New Jersey city/address, name, and phone number, and tap Continue to send your formatted request directly to our WhatsApp at 848-283-1221.",
  },
  {
    question: "Does insurance cover mobile windshield repair or replacement at my home in NJ?",
    answer:
      "Yes! We coordinate directly with major auto insurance providers across New Jersey, USA, and many windshield repairs or replacements qualify for zero out-of-pocket cost depending on your policy.",
  },
];

export default function HomeServicePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Home & Mobile Automotive Services — New Jersey, USA",
      serviceType: "Mobile & At-Home Automotive Care",
      description:
        "At-home and mobile windshield repair & replacement, mobile car key making & smart fob programming, vehicle lockout assistance, remote NJ DMV paperwork support, and auto estimates across all 21 counties in New Jersey, USA.",
      provider: {
        "@type": "AutoRepair",
        name: BUSINESS.name,
        telephone: BUSINESS.phoneTel,
        email: BUSINESS.email,
        address: {
          "@type": "PostalAddress",
          addressRegion: "NJ",
          addressCountry: "US",
        },
      },
      areaServed: {
        "@type": "State",
        name: "New Jersey, USA",
      },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: `${BUSINESS.domain}/home-service`,
        servicePhone: BUSINESS.phoneTel,
        serviceLocation: {
          "@type": "Place",
          name: "Customer Home, Driveway, or Office in New Jersey, USA",
          address: {
            "@type": "PostalAddress",
            addressRegion: "New Jersey",
            addressCountry: "USA",
          },
        },
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#home-service-summary", "h1"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: BUSINESS.domain,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Home & Mobile Service (New Jersey, USA)",
          item: `${BUSINESS.domain}/home-service`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_SERVICE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="pb-24 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section */}
      <section className="bg-grid-slate border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
          >
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-blue-700">
              Home &amp; Mobile Service · New Jersey, USA
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-extrabold text-blue-700">
              <Home className="h-3.5 w-3.5" />
              <span>Doorstep &amp; On-Site Mobile Care</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-extrabold text-slate-800">
              <MapPin className="h-3.5 w-3.5 text-blue-700" />
              <span>Location: New Jersey, USA (All 21 Counties)</span>
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl">
            At-Home &amp; Mobile Auto Services Across{" "}
            <span className="text-blue-700">New Jersey, USA</span>
          </h1>

          <p
            id="home-service-summary"
            className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Can&apos;t leave home or stuck at work? {BUSINESS.name} brings
            certified mobile auto glass repair &amp; replacement, on-site car
            key cutting &amp; smart key fob programming, lockout assistance, and
            from-home NJ DMV paperwork &amp; estimate support directly to
            drivers anywhere in <strong>New Jersey, USA</strong>.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-blue-700 px-6 text-base font-extrabold text-white shadow-lg shadow-blue-900/15 transition-all hover:bg-blue-800"
            >
              <span>Book Home Service Online</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
            <a
              href={buildGeneralWhatsAppUrl(
                `Hello ${BUSINESS.name}! I would like to book Home / Mobile Auto Service at my location in New Jersey, USA.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl border border-slate-300 bg-white px-6 text-base font-extrabold text-slate-950 shadow-2xs hover:border-blue-300"
            >
              <WhatsAppIcon className="h-5 w-5 text-blue-700" />
              <span>WhatsApp {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 text-sm font-extrabold text-slate-900 hover:border-blue-200"
            >
              <Phone className="h-4 w-4 text-blue-700" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-blue-700" />
              Service Location: New Jersey, USA
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-blue-700" />
              {BUSINESS.hoursCompact}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-blue-700" />
              20+ Years NJ Automotive Experience
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        {/* 5 Home & Mobile Services Cards */}
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Doorstep &amp; Remote Convenience
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-950 sm:text-3xl">
            Services Available From Your Home or Office in New Jersey, USA
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES_OFFERED.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold text-blue-700 ring-1 ring-blue-100">
                    <Home className="h-3 w-3" />
                    <span>{item.badge}</span>
                  </span>
                  <h3 className="mt-3.5 font-display text-xl font-extrabold leading-snug text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-xs font-bold text-slate-800"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/services/${item.categorySlug}#booking-flow`}
                  className="mt-5 flex min-h-[46px] items-center justify-between rounded-2xl bg-[#0B1220] px-4 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-blue-700"
                >
                  <span>Select &amp; Book Home Service</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Step Doorstep Process */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            How It Works
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-950">
            How Home &amp; Mobile Service Works in New Jersey, USA
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Select Your Service Online",
                desc: "Tap Auto Glass, Car Key Making, DMV Services, Auto Body, or Buy/Sell/Finance and check the exact option(s) you need.",
              },
              {
                num: "02",
                title: "Enter Your NJ City / Home Location",
                desc: "Choose 'Home / Mobile Service' in the booking card and include your city, neighborhood, or ZIP code in New Jersey, USA.",
              },
              {
                num: "03",
                title: "Confirm Instant Dispatch on WhatsApp",
                desc: "Your formatted request goes straight to 848-283-1221 so our team confirms timing and dispatches right to you.",
              },
            ].map((s) => (
              <div
                key={s.num}
                className="rounded-2xl border border-slate-200/90 bg-slate-50 p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-xs font-extrabold text-white">
                  {s.num}
                </span>
                <h3 className="mt-3.5 font-display text-lg font-extrabold text-slate-950">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual New Jersey, USA Map & Location Card */}
        <NewJerseyMapCard />

        {/* Regional NJ Coverage Pills */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                Statewide NJ Coverage
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-950">
                Home &amp; Mobile Service Coverage Across New Jersey, USA
              </h2>
            </div>
            <Link
              href="/service-areas"
              className="text-sm font-bold text-blue-700 hover:underline"
            >
              View All 21 NJ Counties →
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {NJ_REGIONS.map((reg) => (
              <div
                key={reg.region}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <h3 className="font-display text-base font-extrabold text-slate-950">
                  {reg.region}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {reg.majorAreas.slice(0, 8).map((city) => (
                    <span
                      key={city}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                    >
                      {city}, NJ
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Home Service FAQs */}
        <div className="max-w-4xl">
          <h2 className="mb-5 font-display text-2xl font-extrabold text-slate-950 sm:text-3xl">
            Home &amp; Mobile Service FAQs — New Jersey, USA
          </h2>
          <FaqAccordion items={HOME_SERVICE_FAQS} />
        </div>
      </section>
    </div>
  );
}
