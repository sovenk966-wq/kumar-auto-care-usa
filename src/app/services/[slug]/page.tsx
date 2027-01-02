import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Clock, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { getCategoryBySlug, SERVICE_CATEGORIES } from "@/data/services";
import { ServiceBookingFlow } from "@/components/ServiceBookingFlow";
import { CategoryIcon } from "@/components/CategoryIcon";

export async function generateStaticParams() {
  return SERVICE_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${category.headline} in NJ · Mobile & Same-Day | Call ${BUSINESS.phoneDisplay}`,
    description: `${category.intro} Fast NJ service — call ${BUSINESS.phoneDisplay} for a free quote or book online via WhatsApp/SMS.`,
    alternates: {
      canonical: `/services/${category.slug}`,
    },
    openGraph: {
      title: `${category.headline} — ${BUSINESS.name}`,
      description: category.intro,
      url: `${BUSINESS.domain}/services/${category.slug}`,
      images: [
        {
          url: category.image,
          width: 1200,
          height: 900,
          alt: category.imageAlt,
        },
      ],
    },
  };
}

export default async function ServiceCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const otherCategories = SERVICE_CATEGORIES.filter(
    (item) => item.slug !== category.slug
  );

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: category.name,
    name: category.headline,
    description: category.intro,
    provider: {
      "@type": "AutoRepair",
      name: BUSINESS.name,
      telephone: BUSINESS.phoneTel,
      email: BUSINESS.email,
      areaServed: "New Jersey",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: category.name,
      itemListElement: category.services.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.name,
          description: item.description,
        },
      })),
    },
  };

  const breadcrumbSchema = {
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
        name: "Services",
        item: `${BUSINESS.domain}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${BUSINESS.domain}/services/${category.slug}`,
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Compact Mobile Header + Split Desktop Hero (keeps selectable services immediately above the fold on phones!) */}
      <section className="bg-grid-slate border-b border-slate-200 bg-white py-5 sm:py-8 lg:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500"
          >
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-slate-900">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-blue-700">{category.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-700">
                <CategoryIcon
                  name={category.iconName}
                  className="h-3.5 w-3.5"
                />
                <span>{category.badge}</span>
              </div>
              <h1 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
                {category.headline}
              </h1>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-base">
                {category.intro}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-4 text-xs font-extrabold text-white shadow-sm hover:bg-blue-800 sm:text-sm"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>Call {BUSINESS.phoneDisplay} (Free Quote)</span>
                </a>
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-bold text-slate-700">
                  <Clock className="h-4 w-4 text-blue-700" />
                  <span>{category.services.length} Services · Home &amp; In-Shop</span>
                </span>
              </div>
            </div>

            {/* Framed photo shown on desktop so mobile users see selectable services immediately above the fold */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#0B1220] p-2 shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    priority
                    sizes="480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Select-Services -> Continue -> Details -> WhatsApp Flow */}
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="h-96 animate-pulse rounded-3xl bg-slate-200/70" />
          </div>
        }
      >
        <ServiceBookingFlow category={category} />
      </Suspense>

      {/* Related Service Divisions for Internal SEO Linking */}
      <section className="border-t border-slate-200 bg-white py-14 pb-28 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-700">
                Explore More
              </span>
              <h2 className="mt-0.5 font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
                Other Automotive Divisions at {BUSINESS.shortName}
              </h2>
            </div>
            <Link
              href="/services"
              className="shrink-0 whitespace-nowrap text-xs font-bold text-blue-700 hover:underline sm:text-sm"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <CategoryIcon name={other.iconName} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 font-display text-base font-extrabold text-slate-950 group-hover:text-blue-700">
                    {other.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {other.cardSummary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                  <span>{other.services.length} Services</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
