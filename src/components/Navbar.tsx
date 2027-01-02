"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES, TOTAL_SUB_SERVICES } from "@/data/services";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";
import { CategoryIcon } from "./CategoryIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const closeAll = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <>
      {/* Top Corporate Utility Strip */}
      <div className="border-b border-slate-800 bg-[#0B1220] text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-[11px] font-medium sm:px-6 sm:text-xs lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/home-service"
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-blue-300"
            >
              <MapPin className="h-3.5 w-3.5 text-blue-400" />
              <span>Location: New Jersey, USA · Home Service Available</span>
            </Link>
            <span className="hidden items-center gap-1.5 text-slate-400 lg:inline-flex">
              <Clock className="h-3.5 w-3.5 text-blue-400" />
              <span>{BUSINESS.hoursCompact}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${BUSINESS.email}`}
              className="hidden items-center gap-1.5 text-slate-300 transition-colors hover:text-white sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-blue-400" />
              <span>{BUSINESS.email}</span>
            </a>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 font-bold text-white transition-colors hover:text-blue-300"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-blue-400" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Light Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? "border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md"
            : "border-b border-slate-200/80 bg-white/95 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={closeAll}
            className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            aria-label={`${BUSINESS.name} Home`}
          >
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            <Link
              href="/"
              onClick={closeAll}
              className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-[13.5px] font-semibold transition-colors xl:px-3 xl:text-sm ${
                isActive("/")
                  ? "bg-slate-100 text-slate-950"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              Home
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                className={`inline-flex whitespace-nowrap items-center gap-1 rounded-xl px-2.5 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer xl:px-3 xl:text-sm ${
                  isActive("/services")
                    ? "bg-slate-100 text-slate-950"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-blue-700" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 top-full mt-3 w-[680px] -translate-x-1/2 overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-950/15"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 px-2 pb-2.5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-700">
                        5 Specialist Automotive Divisions
                      </span>
                      <p className="text-xs text-slate-500">
                        Choose a division to select services &amp; send directly to WhatsApp
                      </p>
                    </div>
                    <Link
                      href="/services"
                      onClick={closeAll}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-900 transition-colors hover:bg-blue-50 hover:text-blue-700"
                    >
                      <span>All {TOTAL_SUB_SERVICES} Services</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {SERVICE_CATEGORIES.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/services/${category.slug}`}
                        role="menuitem"
                        onClick={closeAll}
                        className="group flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-3 transition-all hover:border-blue-200 hover:bg-blue-50/40"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-700 shadow-xs transition-colors group-hover:border-blue-700 group-hover:bg-blue-700 group-hover:text-white">
                          <CategoryIcon
                            name={category.iconName}
                            className="h-4.5 w-4.5"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-start justify-between gap-2">
                            <span className="text-[13.5px] font-bold leading-snug text-slate-950 group-hover:text-blue-700">
                              {category.name}
                            </span>
                            <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200">
                              {category.services.length}
                            </span>
                          </span>
                          <span className="mt-0.5 block line-clamp-1 text-xs text-slate-500">
                            {category.cardSummary}
                          </span>
                        </span>
                      </Link>
                    ))}

                    <Link
                      href="/book"
                      role="menuitem"
                      onClick={closeAll}
                      className="group flex items-center justify-between rounded-2xl bg-[#0B1220] p-3.5 text-white transition-colors hover:bg-blue-700"
                    >
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-300">
                          Guided Wizard
                        </span>
                        <span className="mt-0.5 block text-sm font-bold">
                          All-In-One Booking Page
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/home-service"
              onClick={closeAll}
              className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-[13.5px] font-semibold transition-colors xl:px-3 xl:text-sm ${
                isActive("/home-service")
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              Home Service
            </Link>

            <Link
              href="/service-areas"
              onClick={closeAll}
              className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-[13.5px] font-semibold transition-colors xl:px-3 xl:text-sm ${
                isActive("/service-areas")
                  ? "bg-slate-100 text-slate-950"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              Service Areas
            </Link>

            <Link
              href="/blog"
              onClick={closeAll}
              className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-[13.5px] font-semibold transition-colors xl:px-3 xl:text-sm ${
                isActive("/blog")
                  ? "bg-slate-100 text-slate-950"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              Guides
            </Link>

            <Link
              href="/faq"
              onClick={closeAll}
              className={`hidden whitespace-nowrap rounded-xl px-2.5 py-2 text-[13.5px] font-semibold transition-colors xl:inline-flex xl:px-3 xl:text-sm ${
                isActive("/faq")
                  ? "bg-slate-100 text-slate-950"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              FAQ
            </Link>

            <Link
              href="/about"
              onClick={closeAll}
              className={`hidden whitespace-nowrap rounded-xl px-2.5 py-2 text-[13.5px] font-semibold transition-colors xl:inline-flex xl:px-3 xl:text-sm ${
                isActive("/about")
                  ? "bg-slate-100 text-slate-950"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              About
            </Link>

            <Link
              href="/contact"
              onClick={closeAll}
              className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-[13.5px] font-semibold transition-colors xl:px-3 xl:text-sm ${
                isActive("/contact")
                  ? "bg-slate-100 text-slate-950"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 shadow-2xs transition-all hover:border-blue-300 hover:bg-blue-50/50 xl:px-3.5 xl:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-blue-700" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/book"
              onClick={closeAll}
              className="inline-flex shrink-0 whitespace-nowrap items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm shadow-blue-900/15 transition-all hover:bg-blue-800 active:scale-[0.98] xl:px-4 xl:text-sm"
            >
              <span>Book a Service</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
              className="inline-flex h-10 shrink-0 whitespace-nowrap items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 text-xs font-extrabold text-white shadow-xs active:scale-95"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>Call</span>
            </a>
            <Link
              href="/book"
              onClick={closeAll}
              className="inline-flex h-10 shrink-0 whitespace-nowrap items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-extrabold text-slate-900 shadow-2xs"
            >
              Book
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 transition-colors active:bg-slate-100 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeAll}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
          />
          <div className="relative ml-auto flex h-full w-full max-w-[350px] flex-col bg-white text-slate-900 shadow-2xl">
            <div className="flex h-[72px] items-center justify-between border-b border-slate-200 px-4">
              <BrandLogo variant="dark" compact />
              <button
                type="button"
                onClick={closeAll}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <nav className="space-y-1.5" aria-label="Mobile Primary">
                <Link
                  href="/"
                  onClick={closeAll}
                  className={`flex min-h-[46px] items-center justify-between rounded-xl px-3.5 text-sm font-bold transition-colors ${
                    isActive("/")
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span>Home</span>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </Link>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    className="flex min-h-[48px] w-full items-center justify-between px-3.5 text-sm font-bold text-slate-950 cursor-pointer"
                  >
                    <span>Service Divisions (5)</span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-500 transition-transform ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="space-y-1 border-t border-slate-200 bg-white p-2">
                      {SERVICE_CATEGORIES.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/services/${category.slug}`}
                          onClick={closeAll}
                          className={`flex min-h-[44px] items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors ${
                            pathname === `/services/${category.slug}`
                              ? "bg-blue-50 text-blue-700"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-blue-700">
                            <CategoryIcon name={category.iconName} className="h-4 w-4" />
                          </span>
                          <span className="flex-1 leading-tight">{category.name}</span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                            {category.services.length}
                          </span>
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        onClick={closeAll}
                        className="mt-1 flex min-h-[40px] items-center justify-center rounded-xl bg-slate-100 text-xs font-bold text-blue-700"
                      >
                        Search All {TOTAL_SUB_SERVICES} Services →
                      </Link>
                    </div>
                  )}
                </div>

                {[
                  { href: "/home-service", label: "Home & Mobile Service (NJ, USA)" },
                  { href: "/book", label: "Online Service Booking" },
                  { href: "/service-areas", label: "NJ Service Areas (21 Counties)" },
                  { href: "/blog", label: "NJ Auto & DMV Guides" },
                  { href: "/faq", label: "Frequently Asked Questions" },
                  { href: "/about", label: "About Kumar Auto Care" },
                  { href: "/contact", label: "Contact & Location (New Jersey, USA)" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeAll}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-3.5 text-sm font-bold transition-colors ${
                      isActive(link.href)
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-2 border-t border-slate-200 bg-slate-50 p-4">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 text-sm font-bold text-white shadow-sm"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>WhatsApp {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-900"
              >
                <Phone className="h-4 w-4 text-blue-700" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
