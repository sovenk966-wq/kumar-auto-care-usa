import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import { getLocalAreaBySlug, LOCAL_AREA_HUBS } from "@/data/areas";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { CategoryIcon } from "@/components/CategoryIcon";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export async function generateStaticParams() {
  return LOCAL_AREA_HUBS.map((area) => ({
    slug: area.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getLocalAreaBySlug(slug);
  if (!area) {
    return { title: "Service Area Not Found" };
  }

  return {
    title: `${area.name} — Auto Care, DMV Services, Glass & Car Keys`,
    description: area.metaDescription,
    alternates: {
      canonical: `/service-areas/${area.slug}`,
    },
    openGraph: {
      title: `${area.name} | ${BUSINESS.name}`,
      description: area.metaDescription,
      url: `${BUSINESS.domain}/service-areas/${area.slug}`,
      images: [
        {
          url: "/images/hero-auto-care.jpg",
          width: 1280,
          height: 720,
          alt: `${BUSINESS.name} serving ${area.name}`,
        },
      ],
    },
  };
}

export default async function LocalAreaHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getLocalAreaBySlug(slug);

  if (!area) {
    notFound();
  }

  const otherAreas = LOCAL_AREA_HUBS.filter((a) => a.slug !== area.slug);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: area.headline,
      description: area.metaDescription,
      provider: {
        "@type": "AutoRepair",
        name: BUSINESS.name,
        url: BUSINESS.domain,
        telephone: BUSINESS.phoneTel,
        email: BUSINESS.email,
      },
      areaServed: [
        ...area.counties.map((county) => ({
          "@type": "AdministrativeArea",
          name: `${county}, New Jersey`,
        })),
        ...area.cities.map((city) => ({
          "@type": "City",
          name: `${city}, New Jersey`,
        })),
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#area-geo-summary", "h1"],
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
          name: "NJ Service Areas",
          item: `${BUSINESS.domain}/service-areas`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: area.name,
          item: `${BUSINESS.domain}/service-areas/${area.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: area.localFaqs.map((faq) => ({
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

      {/* Local Hub Hero */}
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
            <Link href="/service-areas" className="hover:text-slate-900">
              NJ Service Areas
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-blue-700">{area.shortName}</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <MapPin className="h-3.5 w-3.5" />
            <span>{area.regionLabel}</span>
          </span>

          <h1 className="mt-3.5 max-w-4xl font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl">
            {area.headline}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {area.intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl bg-blue-700 px-6 text-sm font-extrabold text-white shadow-sm hover:bg-blue-800"
            >
              <span>Book a Service Online</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildGeneralWhatsAppUrl(
                `Hello ${BUSINESS.name}, I am looking for automotive / DMV service in ${area.shortName}, NJ.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 text-sm font-extrabold text-slate-950 hover:border-blue-300"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 text-blue-700" />
              <span>WhatsApp {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 text-sm font-bold text-slate-800 hover:border-blue-200"
            >
              <Phone className="h-4 w-4 text-blue-700" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 pt-10 sm:px-6 lg:px-8 lg:pt-12">
        {/* GEO Direct Answer Summary Card */}
        <div
          id="area-geo-summary"
          className="rounded-3xl border border-blue-200 bg-blue-50/70 p-6 sm:p-7"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700">
            <Sparkles className="h-4 w-4" />
            <span>Local Coverage Summary</span>
          </div>
          <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
            {area.keyTakeaway}
          </p>
        </div>

        {/* Popular Local Requests Cards */}
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
            Top Local Services
          </span>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-950 sm:text-3xl">
            Most Requested Services in {area.shortName}
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {area.popularRequests.map((req) => (
              <Link
                key={req.title}
                href={`/services/${req.categorySlug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <h3 className="font-display text-lg font-extrabold text-slate-950 group-hover:text-blue-700">
                    {req.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {req.detail}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700">
                  <span>Select Services &amp; Book via WhatsApp</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Cities, Counties & Commuter Corridors Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-7 lg:col-span-7">
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              Towns &amp; Communities Served
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Counties: {area.counties.join(", ")}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {area.cities.map((city) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-700" />
                  <span>{city}, NJ</span>
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-7 lg:col-span-5">
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              Major Commuter Corridors
            </h2>
            <ul className="mt-4 space-y-2.5">
              {area.corridors.map((road) => (
                <li
                  key={road}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 sm:text-sm"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-blue-700" />
                  <span>{road}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* All 5 Service Divisions Available */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-slate-950">
            All 5 Automotive Divisions Serving {area.shortName}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-blue-300 hover:bg-white"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-700 group-hover:bg-blue-700 group-hover:text-white">
                    <CategoryIcon name={cat.iconName} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display text-sm font-extrabold text-slate-950 group-hover:text-blue-700">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {cat.services.length} services
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                  <span>Open</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Local FAQs */}
        <div className="max-w-4xl">
          <h2 className="mb-4 font-display text-2xl font-extrabold text-slate-950">
            Local Questions for {area.shortName} Drivers
          </h2>
          <FaqAccordion items={area.localFaqs} />
        </div>

        {/* Other NJ Areas */}
        <div className="border-t border-slate-200 pt-8">
          <h2 className="font-display text-xl font-extrabold text-slate-950">
            Other New Jersey Service Hubs
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherAreas.map((other) => (
              <Link
                key={other.slug}
                href={`/service-areas/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-900 shadow-2xs transition-all hover:border-blue-300 hover:text-blue-700"
              >
                <span>{other.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-blue-700 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
