"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import {
  buildServiceSmsUrl,
  buildServiceWhatsAppUrl,
  formatServiceBookingMessage,
} from "@/lib/whatsapp";
import { CategoryIcon } from "./CategoryIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

const SERVICE_MODES = [
  "Home / Mobile Service (At My NJ Location)",
  "Standard Appointment / Consultation",
] as const;

const TIMING_OPTIONS = [
  "Today / Urgent",
  "Tomorrow",
  "This Week",
  "Just Need a Quote",
] as const;

export function BookingWizard() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>(
    SERVICE_CATEGORIES[0].slug
  );
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [serviceMode, setServiceMode] = useState<string>(SERVICE_MODES[0]);
  const [customerLocation, setCustomerLocation] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [vehicleInfo, setVehicleInfo] = useState("");
  const [preferredTiming, setPreferredTiming] = useState<string>("This Week");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSmsUrl, setSubmittedSmsUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const wizardTopRef = useRef<HTMLDivElement>(null);

  const activeCategory = useMemo(
    () =>
      SERVICE_CATEGORIES.find((cat) => cat.slug === selectedCategorySlug) ??
      SERVICE_CATEGORIES[0],
    [selectedCategorySlug]
  );

  const selectedServices = useMemo(
    () =>
      activeCategory.services.filter((srv) =>
        selectedServiceIds.includes(srv.id)
      ),
    [activeCategory, selectedServiceIds]
  );

  const scrollToTop = () => {
    setTimeout(() => {
      wizardTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 30);
  };

  const handleChooseCategory = (slug: string) => {
    if (slug !== selectedCategorySlug) {
      setSelectedCategorySlug(slug);
      setSelectedServiceIds([]);
      setSubmittedUrl(null);
    }
    setError(null);
    setStep(2);
    scrollToTop();
  };

  const toggleService = (id: string) => {
    setError(null);
    setSubmittedUrl(null);
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleContinueToDetails = () => {
    if (selectedServices.length === 0) return;
    setError(null);
    setStep(3);
    scrollToTop();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (selectedServices.length === 0) {
      setError("Please select at least one service first.");
      setStep(2);
      scrollToTop();
      return;
    }
    if (!customerName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (customerPhone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }

    const payload = {
      categoryName: activeCategory.name,
      selectedServices: selectedServices.map((s) => s.name),
      serviceMode,
      customerLocation: customerLocation.trim() || undefined,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      vehicleInfo: vehicleInfo.trim() || undefined,
      preferredTiming,
      notes: notes.trim() || undefined,
    };

    const url = buildServiceWhatsAppUrl(payload);
    setSubmittedUrl(url);
    setSubmittedSmsUrl(buildServiceSmsUrl(payload));
    setSubmittedMessage(formatServiceBookingMessage(payload));
    setCopied(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={wizardTopRef} className="scroll-mt-24 mx-auto max-w-4xl pb-24">
      {/* Crisp 3-Step Interactive Progress Header */}
      <div className="mb-6 grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xs sm:gap-3 sm:p-3.5">
        {[
          {
            num: 1 as const,
            label: "Choose Category",
            shortLabel: "Category",
            enabled: true,
          },
          {
            num: 2 as const,
            label: "Select Services",
            shortLabel: "Services",
            enabled: step >= 2,
          },
          {
            num: 3 as const,
            label: "Your Details",
            shortLabel: "Details",
            enabled: selectedServices.length > 0,
          },
        ].map((item) => {
          const isActive = step === item.num;
          const isDone = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              disabled={!item.enabled}
              onClick={() => {
                if (item.enabled) {
                  setStep(item.num);
                  scrollToTop();
                }
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 transition-colors sm:justify-start sm:gap-2.5 sm:px-3 ${
                isActive ? "bg-blue-50/90" : ""
              } ${item.enabled ? "cursor-pointer" : "cursor-default opacity-60"}`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold sm:h-8 sm:w-8 sm:text-xs ${
                  isDone
                    ? "bg-[#0B1220] text-white"
                    : isActive
                      ? "bg-blue-700 text-white"
                      : "bg-slate-100 text-slate-500"
                }`}
              >
                {isDone ? <Check className="h-3.5 w-3.5" /> : item.num}
              </span>
              <span
                className={`text-xs font-extrabold sm:text-sm ${
                  isActive
                    ? "text-blue-700"
                    : isDone
                      ? "text-slate-950"
                      : "text-slate-500"
                }`}
              >
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.shortLabel}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* STEP 1 SCREEN: Pick Category (Compact on mobile so all 5 fit cleanly & tap immediately opens Step 2!) */}
      {step === 1 && (
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-7">
          <div className="mb-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-700">
              Step 1 of 3
            </span>
            <h2 className="mt-1 font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
              Tap a Category to Start
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Choosing any category immediately opens its available services.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleChooseCategory(cat.slug)}
                className="group flex items-center gap-3.5 rounded-2xl border-2 border-slate-200 bg-white p-3 text-left transition-all hover:border-blue-600 hover:bg-blue-50/30 hover:shadow-md active:scale-[0.99] cursor-pointer sm:p-4"
              >
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-900 sm:h-20 sm:w-24">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="120px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-700">
                    <CategoryIcon name={cat.iconName} className="h-3.5 w-3.5" />
                    <span>{cat.services.length} Services</span>
                  </div>
                  <h3 className="mt-0.5 font-display text-base font-extrabold leading-snug text-slate-950 group-hover:text-blue-700">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                    {cat.cardSummary}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* STEP 2 SCREEN: Select Specific Services + Slide-Up Sticky Continue Bar */}
      {step === 2 && (
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  scrollToTop();
                }}
                className="mb-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-700 hover:underline cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Change Category</span>
              </button>
              <h2 className="font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
                {activeCategory.name}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                Tap one or more services below, then press Continue.
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                selectedServices.length > 0
                  ? "bg-blue-700 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {selectedServices.length} selected
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
            {activeCategory.services.map((srv) => {
              const isSelected = selectedServiceIds.includes(srv.id);
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => toggleService(srv.id)}
                  aria-pressed={isSelected}
                  className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-blue-700 bg-blue-50/70 shadow-xs"
                      : "border-slate-200 bg-slate-50/40 hover:border-blue-300 hover:bg-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 ${
                      isSelected
                        ? "border-blue-700 bg-blue-700 text-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block font-display text-[15px] font-extrabold leading-snug text-slate-950">
                      {srv.name}
                    </span>
                    {srv.highlight && (
                      <span
                        className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          isSelected
                            ? "bg-blue-700 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        <Sparkles className="h-2.5 w-2.5" />
                        {srv.highlight}
                      </span>
                    )}
                    <span className="mt-1.5 block text-xs leading-relaxed text-slate-600">
                      {srv.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Desktop inline Continue button as well */}
          {selectedServices.length > 0 && (
            <div className="mt-6 hidden justify-end sm:flex">
              <button
                type="button"
                onClick={handleContinueToDetails}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-2xl bg-blue-700 px-7 text-sm font-extrabold text-white shadow-lg shadow-blue-900/20 hover:bg-blue-800 cursor-pointer"
              >
                <span>
                  Continue with {selectedServices.length} Service
                  {selectedServices.length === 1 ? "" : "s"}
                </span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
            </div>
          )}

          {/* Fixed Bottom Slide-Up Continue Bar whenever >= 1 service is selected */}
          {selectedServices.length > 0 && (
            <div
              className="fixed bottom-0 left-0 right-0 z-50 border-t border-blue-200 bg-white px-4 py-3 shadow-[0_-12px_32px_rgba(15,23,42,0.14)]"
              style={{
                paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-blue-700">
                    ✓ {selectedServices.length} Service
                    {selectedServices.length === 1 ? "" : "s"} Selected
                  </span>
                  <span className="block truncate text-xs font-bold text-slate-700">
                    {selectedServices.map((s) => s.name).join(", ")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleContinueToDetails}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-extrabold text-white shadow-md shadow-blue-900/20 transition-all hover:bg-blue-800 active:scale-[0.98] cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* STEP 3 SCREEN: Customer Details -> Direct to WhatsApp */}
      {step === 3 && (
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
          <div className="bg-[#0B1220] px-5 py-5 text-white sm:px-7">
            <button
              type="button"
              onClick={() => {
                setStep(2);
                scrollToTop();
              }}
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-blue-300 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to {activeCategory.shortName} Services</span>
            </button>
            <h2 className="font-display text-xl font-extrabold">
              Step 3 · Enter Your Details &amp; Send on WhatsApp
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 p-5 sm:p-7"
            noValidate
          >
            {/* Selected summary */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  {activeCategory.name}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                >
                  Edit Services
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedServices.map((srv) => (
                  <span
                    key={srv.id}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 ring-1 ring-blue-200"
                  >
                    <span>{srv.name}</span>
                    <button
                      type="button"
                      onClick={() => toggleService(srv.id)}
                      aria-label={`Remove ${srv.name}`}
                      className="ml-0.5 rounded p-0.5 text-slate-400 hover:text-slate-900 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-3 text-sm font-medium text-slate-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Service Preference (New Jersey, USA)
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SERVICE_MODES.map((mode) => {
                  const isActive = serviceMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setServiceMode(mode)}
                      className={`flex min-h-[42px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? "border-blue-700 bg-blue-50/80 text-blue-950"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <span>{mode}</span>
                      <span
                        className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border ${
                          isActive
                            ? "border-blue-700 bg-blue-700 text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {isActive && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="wizard-location"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Your City / ZIP in New Jersey, USA (Optional)
              </label>
              <input
                id="wizard-location"
                name="location"
                type="text"
                autoComplete="address-level2"
                value={customerLocation}
                onChange={(e) => setCustomerLocation(e.target.value)}
                placeholder="e.g. Edison, NJ 08820 / Home or Office"
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wizard-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Full Name <span className="text-blue-700">*</span>
                </label>
                <input
                  id="wizard-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your full name"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
              </div>

              <div>
                <label
                  htmlFor="wizard-phone"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Phone Number <span className="text-blue-700">*</span>
                </label>
                <input
                  id="wizard-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="(848) 000-0000"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="wizard-vehicle"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Vehicle Year / Make / Model (Optional)
              </label>
              <input
                id="wizard-vehicle"
                name="vehicle"
                type="text"
                value={vehicleInfo}
                onChange={(e) => setVehicleInfo(e.target.value)}
                placeholder="e.g. 2021 Toyota RAV4"
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                Preferred Timing
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TIMING_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPreferredTiming(opt)}
                    className={`min-h-[42px] rounded-xl border px-3 text-xs font-bold transition-all cursor-pointer ${
                      preferredTiming === opt
                        ? "border-blue-700 bg-blue-700 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="wizard-notes"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Notes (Optional)
              </label>
              <textarea
                id="wizard-notes"
                name="notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us anything helpful..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#0B1220] px-4 text-sm font-extrabold text-white shadow-sm hover:bg-slate-800"
              >
                <Phone className="h-4.5 w-4.5 text-blue-400" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <button
                type="submit"
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-blue-700 px-4 text-sm font-extrabold text-white shadow-lg shadow-blue-900/20 transition-all hover:bg-blue-800 cursor-pointer"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Send on WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {submittedUrl && (
              <div className="space-y-2.5 rounded-2xl border border-blue-200 bg-blue-50/80 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                  <CheckCircle2 className="h-4.5 w-4.5 text-blue-700" />
                  <span>Request ready — choose WhatsApp or Text / SMS:</span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 text-xs font-bold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open WhatsApp</span>
                  </a>
                  {submittedSmsUrl && (
                    <a
                      href={submittedSmsUrl}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#0B1220] px-3 text-xs font-bold text-white"
                    >
                      <span>Send via Text / SMS</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 text-xs font-bold text-slate-900 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{copied ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
              </div>
            )}

            <div className="border-t border-slate-100 pt-3 text-center">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-700"
              >
                <Phone className="h-3.5 w-3.5 text-blue-700" />
                <span>Or call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
