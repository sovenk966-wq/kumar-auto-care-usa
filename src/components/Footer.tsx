import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#0B1220] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        {/* Top Footer Callout Card */}
        <div className="mb-12 flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-400">
              Location: New Jersey, USA · Home &amp; Mobile Auto Service
            </span>
            <h3 className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl">
              Book doorstep mobile service or NJ DMV help online in 60 seconds.
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/book"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500"
            >
              <span>Book a Service</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-blue-400" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${BUSINESS.name} Home`}>
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {BUSINESS.footerTagline} Over {BUSINESS.yearsExperience} years of
              trusted automotive experience serving all 21 counties in New
              Jersey.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={BUSINESS.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kumar Auto Care USA on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-blue-400/50 hover:bg-blue-600/20 hover:text-white"
              >
                <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href={BUSINESS.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kumar Auto Care NJ on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-blue-400/50 hover:bg-blue-600/20 hover:text-white"
              >
                <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Kumar Auto Care USA"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/20 text-blue-300 transition-colors hover:bg-blue-600 hover:text-white"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Service Divisions */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
              Service Divisions
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/services/${category.slug}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="font-semibold text-blue-400 transition-colors hover:text-blue-300"
                >
                  Browse All 46 Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Resources */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
              Resources
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/home-service"
                  className="font-semibold text-blue-300 transition-colors hover:text-white"
                >
                  Home &amp; Mobile Service
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-slate-300 transition-colors hover:text-white">
                  Book Online
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  NJ Service Areas
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Auto &amp; DMV Guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-300 transition-colors hover:text-white">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  XML Sitemap
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  AI / LLM Index
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
              Contact &amp; Hours
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="inline-flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-blue-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-blue-300"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>WhatsApp: {BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex items-center gap-2.5 break-all text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-slate-200">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>
                  <strong className="text-white">Location:</strong>{" "}
                  {BUSINESS.serviceArea}
                  <span className="block text-xs text-slate-400">
                    Home &amp; Mobile Service Across All 21 NJ Counties
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-slate-400">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>
                  Mon–Fri: 8:00 AM – 6:00 PM
                  <br />
                  Saturday: 9:00 AM – 4:00 PM
                  <br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 md:flex-row">
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-3">
            <p>© 2026 {BUSINESS.name}. All rights reserved.</p>
            <span className="hidden text-slate-600 sm:inline">·</span>
            <p>
              Created by{" "}
              <a
                href="https://codeorbit.cloud/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-400 transition-colors hover:text-blue-300"
              >
                codeorbit.cloud
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="transition-colors hover:text-white"
            >
              Terms of Service
            </Link>
            <Link
              href="/disclaimer"
              className="transition-colors hover:text-white"
            >
              Service &amp; DMV Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
