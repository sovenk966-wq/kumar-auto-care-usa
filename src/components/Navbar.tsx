"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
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
    const onScroll = () => setScrolled(window.scrollY > 12);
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

  // Lock background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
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
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? "border-b border-white/10 bg-[#0B0F17]/95 shadow-lg shadow-black/20 backdrop-blur-md"
            : "border-b border-white/10 bg-[#0B0F17]/90 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={closeAll}
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-lg"
            aria-label={`${BUSINESS.name} Home`}
          >
            <BrandLogo variant="light" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            <Link
              href="/"
              onClick={closeAll}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                isActive("/")
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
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
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  isActive("/services")
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-[380px] rounded-2xl border border-slate-800 bg-[#0F1520] p-2.5 shadow-2xl shadow-black/50"
                >
                  <div className="mb-1.5 flex items-center justify-between px-3 py-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Select a Service Category
                    </span>
                    <Link
                      href="/services"
                      onClick={closeAll}
                      className="text-xs font-semibold text-amber-400 hover:text-amber-300"
                    >
                      View All →
                    </Link>
                  </div>
                  <div className="space-y-1">
                    {SERVICE_CATEGORIES.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/services/${category.slug}`}
                        role="menuitem"
                        onClick={closeAll}
                        className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/10"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-600/15 text-red-400 group-hover:bg-red-600 group-hover:text-white transition-colors">
                          <CategoryIcon name={category.iconName} className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate text-sm font-semibold text-white">
                              {category.name}
                            </span>
                            <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                              {category.services.length}
                            </span>
                          </span>
                          <span className="mt-0.5 block line-clamp-1 text-xs text-slate-400">
                            {category.cardSummary}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={closeAll}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                isActive("/about")
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              About
            </Link>

            <Link
              href="/contact"
              onClick={closeAll}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                isActive("/contact")
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Phone className="h-4 w-4 text-amber-400" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              href="/services"
              onClick={closeAll}
              className="inline-flex items-center justify-center rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-900/30 transition-all hover:bg-red-700 active:scale-[0.98]"
            >
              Book a Service
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-amber-400 transition-colors active:bg-white/15"
            >
              <Phone className="h-4.5 w-4.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors active:bg-white/15 cursor-pointer"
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
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <div className="relative ml-auto flex h-full w-full max-w-[340px] flex-col bg-[#0B0F17] text-white shadow-2xl">
            <div className="flex h-[72px] items-center justify-between border-b border-white/10 px-4">
              <BrandLogo variant="light" compact />
              <button
                type="button"
                onClick={closeAll}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5">
              <nav className="space-y-1.5" aria-label="Mobile Primary">
                <Link
                  href="/"
                  onClick={closeAll}
                  className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-semibold transition-colors ${
                    isActive("/")
                      ? "bg-white/10 text-white"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  <span>Home</span>
                  <ChevronRight className="h-4 w-4 text-slate-500" />
                </Link>

                <div className="rounded-xl border border-white/10 bg-white/[0.03]">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    className="flex min-h-[48px] w-full items-center justify-between px-4 text-base font-semibold text-white cursor-pointer"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="space-y-1 border-t border-white/10 px-2 py-2">
                      {SERVICE_CATEGORIES.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/services/${category.slug}`}
                          onClick={closeAll}
                          className={`flex min-h-[46px] items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                            pathname === `/services/${category.slug}`
                              ? "bg-red-600/20 text-white"
                              : "text-slate-300 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-600/15 text-red-400">
                            <CategoryIcon name={category.iconName} className="h-4 w-4" />
                          </span>
                          <span className="flex-1 leading-tight">{category.name}</span>
                          <span className="text-xs text-slate-400">
                            {category.services.length}
                          </span>
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        onClick={closeAll}
                        className="mt-1 flex min-h-[42px] items-center justify-center rounded-lg bg-white/5 text-xs font-bold uppercase tracking-wider text-amber-400"
                      >
                        Browse All 46 Services →
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  href="/about"
                  onClick={closeAll}
                  className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-semibold transition-colors ${
                    isActive("/about")
                      ? "bg-white/10 text-white"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  <span>About Us</span>
                  <ChevronRight className="h-4 w-4 text-slate-500" />
                </Link>

                <Link
                  href="/contact"
                  onClick={closeAll}
                  className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-semibold transition-colors ${
                    isActive("/contact")
                      ? "bg-white/10 text-white"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  <span>Contact</span>
                  <ChevronRight className="h-4 w-4 text-slate-500" />
                </Link>
              </nav>
            </div>

            <div className="border-t border-white/10 p-4 space-y-2.5">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 text-sm font-bold text-white shadow-lg transition-colors active:bg-green-700"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-bold text-white transition-colors active:bg-white/15"
              >
                <Phone className="h-4 w-4 text-amber-400" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
