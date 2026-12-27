import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, Phone } from "lucide-react";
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
    title: `${category.headline} | Book via WhatsApp`,
    description: `${category.intro} Select from ${category.services.length} services and send your booking directly on WhatsApp (${BUSINESS.phoneDisplay}).`,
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

      {/* Category Hero */}
      <section className="relative overflow-hidden bg-[#0B0F17] text-white">
        <Image
          src={category.image}
          alt={category.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17] via-[#0B0F17]/90 to-[#0B0F17]/55" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-400"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-white">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-amber-400">{category.name}</span>
          </nav>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <CategoryIcon name={category.iconName} className="h-3.5 w-3.5" />
                <span>{category.badge}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                {category.headline}
              </h1>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.14em] text-red-400">
                {category.subtitle}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {category.intro}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20"
              >
                <Phone className="h-4 w-4 text-amber-400" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <span className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-4 text-xs font-medium text-slate-200">
                <Clock className="h-4 w-4 text-amber-400" />
                <span>{category.services.length} Services</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Select-Services -> Details -> WhatsApp Flow */}
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="h-96 animate-pulse rounded-3xl bg-slate-200/70" />
          </div>
        }
      >
        <ServiceBookingFlow category={category} />
      </Suspense>
    </div>
  );
}
