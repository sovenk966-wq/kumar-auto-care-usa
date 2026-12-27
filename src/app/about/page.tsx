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
  title: "About Us — 20+ Years Serving New Jersey",
  description: `${BUSINESS.aboutParagraphs[0]} Over ${BUSINESS.yearsExperience} years of automotive service experience in New Jersey.`,
  alternates: {
    canonical: "/about",
  },
};

function ValueIcon({ name }: { name: "shield" | "award" | "sparkles" | "users" }) {
  const cls = "h-5 w-5 text-red-600";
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
      {/* Header */}
      <section className="relative overflow-hidden bg-[#0B0F17] py-14 text-white sm:py-20">
        <Image
          src="/images/hero-auto-care.jpg"
          alt="Kumar Auto Care USA modern service studio"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17] via-[#0B0F17]/90 to-[#0B0F17]/60" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-400"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-amber-400">About Us</span>
          </nav>

          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            About {BUSINESS.name}
          </h1>
          <p className="mt-3 text-sm font-bold uppercase tracking-[0.16em] text-amber-400">
            {BUSINESS.aboutSubtitle}
          </p>
        </div>
      </section>

      {/* Story + Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Honest, dependable automotive care for New Jersey drivers.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700">
              {BUSINESS.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                We service all makes and models — domestic, foreign, luxury, and
                commercial vehicles — including cars, trucks, vans, and SUVs.
                Whether you need quick DMV paperwork, your next vehicle,
                collision repair and paint matching, OEM auto glass, or a new
                smart key fob, our team is ready to help.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl bg-green-600 px-6 text-sm font-extrabold text-white shadow-lg transition-colors hover:bg-green-700"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 text-sm font-extrabold text-slate-950 hover:bg-slate-50"
              >
                <Phone className="h-4.5 w-4.5 text-red-600" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-extrabold text-slate-950">
                Service Area &amp; Hours
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <span>
                    <strong className="text-slate-950">Service Area:</strong>{" "}
                    {BUSINESS.serviceArea}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <div className="space-y-1">
                    {BUSINESS.hours.map((entry) => (
                      <div key={entry.days} className="flex gap-3">
                        <span className="font-semibold text-slate-950">
                          {entry.days}:
                        </span>
                        <span
                          className={
                            entry.isClosed ? "font-semibold text-red-600" : ""
                          }
                        >
                          {entry.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {BUSINESS.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#0B0F17] p-5 text-white"
                >
                  <span className="font-display text-2xl font-extrabold text-amber-400">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-xs text-slate-300">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-16">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-red-600">
              Our Core Values
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              What guides every job we do
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS.coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">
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

        {/* Explore All Divisions */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-slate-950">
            Explore our 5 automotive divisions
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/services/${category.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 font-bold text-slate-900 transition-all hover:border-red-300 hover:bg-red-50 hover:text-red-700"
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
