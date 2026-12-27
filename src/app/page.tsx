import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Mail,
  MousePointerClick,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  ListChecks,
} from "lucide-react";
import { BUSINESS, FAQS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { ServiceCategoryCard } from "@/components/ServiceCategoryCard";
import { QuickBookingLauncher } from "@/components/QuickBookingLauncher";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

function ValueIcon({ name }: { name: "shield" | "award" | "sparkles" | "users" }) {
  const cls = "h-5 w-5 text-amber-400";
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

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B0F17] text-white">
        <Image
          src="/images/hero-auto-care.jpg"
          alt="Modern spotless New Jersey automotive care studio featuring luxury SUV and sedan"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17] via-[#0B0F17]/85 to-[#0B0F17]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-[#0B0F17]/40" />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-amber-300 backdrop-blur-sm">
              <Award className="h-3.5 w-3.5" />
              <span>{BUSINESS.yearsExperience} Years Serving New Jersey</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]">
              New Jersey&apos;s Complete{" "}
              <span className="text-red-500">Auto Care</span> — All In One Place.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {BUSINESS.servicesSubtitle} From NJ DMV paperwork and Buy · Sell ·
              Trade · Finance to Auto Body &amp; Paint, Auto Glass, and Car Key
              Making — pick your service and book straight on WhatsApp.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#services"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 text-base font-extrabold text-white shadow-xl shadow-red-900/40 transition-all hover:bg-red-700 active:scale-[0.98]"
              >
                <span>Choose a Service</span>
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl border border-green-400/40 bg-green-600 px-6 text-base font-extrabold text-white shadow-xl shadow-green-950/40 transition-all hover:bg-green-700 active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp {BUSINESS.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-400" />
                {BUSINESS.hoursCompact}
              </span>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-amber-300"
              >
                <Phone className="h-4 w-4 text-red-400" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Trust Metrics Bar */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:mt-16">
            {BUSINESS.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-4 backdrop-blur-md"
              >
                <span className="font-display text-2xl font-extrabold text-amber-400 sm:text-3xl">
                  {item.value}
                </span>
                <span className="mt-1 block text-xs font-medium text-slate-200 sm:text-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-STEP BOOKING STRIP */}
      <section className="relative z-10 -mt-6 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7">
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-600">
                Simple 3-Step Booking
              </span>
              <h2 className="font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
                Book your automotive service in under 60 seconds
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              No account or login required
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Click a Category",
                desc: "Tap DMV Services, Buy/Sell/Finance, Body & Paint, Auto Glass, or Car Key Making.",
                icon: <MousePointerClick className="h-5 w-5 text-red-600" />,
              },
              {
                step: "02",
                title: "Select Your Service(s)",
                desc: "Choose one or multiple services you need and enter your name, number & vehicle info.",
                icon: <ListChecks className="h-5 w-5 text-amber-600" />,
              },
              {
                step: "03",
                title: "Continue to WhatsApp",
                desc: "Tap Continue to open WhatsApp with your complete request ready to send straight to us.",
                icon: <WhatsAppIcon className="h-5 w-5 text-green-600" />,
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50 p-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200/70">
                  {item.icon}
                </span>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">
                    Step {item.step}
                  </span>
                  <h3 className="font-display text-base font-extrabold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE CATEGORIES SHOWCASE */}
      <section
        id="services"
        className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-red-600">
              Our 5 Service Divisions
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Select a category to view &amp; book services
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Tap any category below to open all available services, pick what
              you need, and send your details straight to our WhatsApp.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700"
          >
            <span>Search all 46 services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Balanced 2 + 3 Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredCategories.map((category) => (
            <ServiceCategoryCard
              key={category.slug}
              category={category}
              featured
            />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondaryCategories.map((category) => (
            <ServiceCategoryCard key={category.slug} category={category} />
          ))}
        </div>

        {/* Interactive Quick Launcher */}
        <div className="mt-12">
          <QuickBookingLauncher />
        </div>
      </section>

      {/* ABOUT & CORE VALUES SECTION */}
      <section className="bg-[#0B0F17] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                About {BUSINESS.name}
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Serving New Jersey with integrity since day one.
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {BUSINESS.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  "Free Auto Body Estimates",
                  "Direct Insurance Claims Help",
                  "Mobile Glass Service",
                  "Under-30-Min Chip Repair",
                ].map((perk) => (
                  <span
                    key={perk}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    {perk}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 text-sm font-bold text-white transition-colors hover:bg-white/20"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {BUSINESS.coreValues.map((value) => (
                <div
                  key={value.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-amber-400/30 hover:bg-white/[0.07]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 ring-1 ring-amber-400/25">
                    <ValueIcon name={value.icon} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-red-600">
            Frequently Asked Questions
          </span>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Everything you need to know before booking
          </h2>
        </div>
        <FaqAccordion items={FAQS} />
      </section>

      {/* FINAL HIGH-CONTRAST CTA BAND */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-[#0B0F17] p-8 text-white shadow-2xl shadow-red-900/20 sm:p-12 lg:p-14">
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                Ready to Get Started?
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Call, WhatsApp, or email Kumar Auto Care USA today.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-red-50/90 sm:text-base">
                Fast, honest automotive help across New Jersey — all makes and
                models welcome.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-2xl bg-green-600 px-6 text-sm font-extrabold text-white shadow-lg transition-all hover:bg-green-700"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>WhatsApp {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex min-h-[52px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-2xl bg-white px-6 text-sm font-extrabold text-slate-950 shadow-lg transition-all hover:bg-slate-100"
              >
                <Phone className="h-4.5 w-4.5 shrink-0 text-red-600" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-medium text-red-50/90 sm:text-sm">
            <a
              href={`mailto:${BUSINESS.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail className="h-4 w-4 text-amber-300" />
              {BUSINESS.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-300" />
              {BUSINESS.hoursCompact}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
