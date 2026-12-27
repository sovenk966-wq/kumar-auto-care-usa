"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Phone,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES, type ServiceCategory } from "@/data/services";
import {
  buildServiceWhatsAppUrl,
  formatServiceBookingMessage,
} from "@/lib/whatsapp";
import { CategoryIcon } from "./CategoryIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface ServiceBookingFlowProps {
  category: ServiceCategory;
}

const TIMING_OPTIONS = [
  "Today / Urgent",
  "Tomorrow",
  "This Week",
  "Just Need a Quote",
] as const;

export function ServiceBookingFlow({ category }: ServiceBookingFlowProps) {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service");

  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (
      initialServiceParam &&
      category.services.some((item) => item.id === initialServiceParam)
    ) {
      return [initialServiceParam];
    }
    return [];
  });

  const [prevServiceParam, setPrevServiceParam] = useState<string | null>(
    initialServiceParam
  );
  if (initialServiceParam !== prevServiceParam) {
    setPrevServiceParam(initialServiceParam);
    if (
      initialServiceParam &&
      category.services.some((item) => item.id === initialServiceParam) &&
      !selectedIds.includes(initialServiceParam)
    ) {
      setSelectedIds((prev) => [...prev, initialServiceParam]);
    }
  }

  const [query, setQuery] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [vehicleInfo, setVehicleInfo] = useState("");
  const [preferredTiming, setPreferredTiming] = useState<string>("This Week");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const formSectionRef = useRef<HTMLDivElement>(null);
  const servicesSectionRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const filteredServices = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return category.services;
    return category.services.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed)
    );
  }, [category.services, query]);

  const selectedServices = useMemo(
    () => category.services.filter((item) => selectedIds.includes(item.id)),
    [category.services, selectedIds]
  );

  const toggleService = (id: string) => {
    setFormError(null);
    setSubmittedUrl(null);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToForm = () => {
    formSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (selectedServices.length === 0) {
      setFormError(
        "Please select at least one service from the list before continuing to WhatsApp."
      );
      servicesSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    if (!customerName.trim()) {
      setFormError("Please enter your full name so our team knows who to ask for.");
      nameInputRef.current?.focus();
      return;
    }

    const phoneDigits = customerPhone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
      setFormError("Please enter a valid phone number where we can reach you.");
      return;
    }

    const payload = {
      categoryName: category.name,
      selectedServices: selectedServices.map((s) => s.name),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      vehicleInfo: vehicleInfo.trim() || undefined,
      preferredTiming,
      notes: notes.trim() || undefined,
    };

    const whatsappUrl = buildServiceWhatsAppUrl(payload);
    const formattedMessage = formatServiceBookingMessage(payload);

    setSubmittedUrl(whatsappUrl);
    setSubmittedMessage(formattedMessage);
    setCopied(false);

    // Open WhatsApp directly inside the synchronous user gesture handler
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const currentStep = submittedUrl
    ? 3
    : selectedServices.length > 0
      ? 2
      : 1;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 lg:px-8 lg:pb-20 lg:pt-10">
      {/* Category Quick-Switcher */}
      <div className="mb-8">
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Switch Service Category
        </p>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {SERVICE_CATEGORIES.map((cat) => {
            const isActive = cat.slug === category.slug;
            return (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? "border-slate-950 bg-slate-950 text-white shadow-md shadow-slate-900/15"
                    : "border-slate-200 bg-white text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                }`}
              >
                <CategoryIcon name={cat.iconName} className="h-4 w-4" />
                <span>{cat.shortName}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {cat.services.length}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3-Step Visual Progress Header */}
      <div className="mb-8 grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:gap-4 sm:p-4">
        {[
          { step: 1, label: "Select Services", shortLabel: "Services" },
          { step: 2, label: "Your Details", shortLabel: "Details" },
          { step: 3, label: "Send on WhatsApp", shortLabel: "WhatsApp" },
        ].map(({ step, label, shortLabel }) => {
          const isComplete = currentStep > step;
          const isActive = currentStep === step;
          return (
            <div key={step} className="flex items-center gap-2 sm:gap-3">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors sm:h-9 sm:w-9 sm:text-sm ${
                  isComplete
                    ? "bg-green-600 text-white"
                    : isActive
                      ? "bg-red-600 text-white shadow-sm shadow-red-600/30"
                      : "bg-slate-100 text-slate-500"
                }`}
              >
                {isComplete ? <Check className="h-4 w-4" /> : step}
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Step {step}
                </span>
                <span
                  className={`block truncate text-xs font-bold sm:text-sm ${
                    isActive || isComplete ? "text-slate-950" : "text-slate-500"
                  }`}
                >
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{shortLabel}</span>
                </span>
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Split Booking Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN: Selectable Sub-Services */}
        <div ref={servicesSectionRef} className="scroll-mt-24 lg:col-span-7">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-950">
                Choose Your Service(s)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Tap one or more options below to include them in your WhatsApp
                request.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {selectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIds([]);
                    setSubmittedUrl(null);
                  }}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                >
                  Clear ({selectedIds.length})
                </button>
              )}
              <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
                {selectedIds.length} selected
              </span>
            </div>
          </div>

          {/* Search bar when category has > 6 items */}
          {category.services.length > 6 && (
            <div className="relative mb-4">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
              <input
                id="category-service-filter"
                name="filter"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Filter ${category.shortName.toLowerCase()} services...`}
                aria-label={`Filter ${category.name} services`}
                className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
              />
            </div>
          )}

          {/* Service Selection Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {filteredServices.map((service) => {
              const isSelected = selectedIds.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-pressed={isSelected}
                  className={`group flex h-full w-full flex-col rounded-2xl border-2 p-4 text-left transition-all cursor-pointer sm:p-5 ${
                    isSelected
                      ? "border-red-600 bg-red-50/70 shadow-md shadow-red-900/5"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                        isSelected
                          ? "border-red-600 bg-red-600 text-white"
                          : "border-slate-300 bg-white group-hover:border-red-400"
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-display text-[15px] font-bold leading-snug ${
                            isSelected ? "text-red-950" : "text-slate-950"
                          }`}
                        >
                          {service.name}
                        </span>
                      </div>
                      {service.highlight && (
                        <span
                          className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            isSelected
                              ? "bg-red-600 text-white"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          <Sparkles className="h-2.5 w-2.5" />
                          {service.highlight}
                        </span>
                      )}
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto pt-3 flex items-center justify-end">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isSelected
                          ? "text-red-600"
                          : "text-slate-400 group-hover:text-slate-700"
                      }`}
                    >
                      {isSelected ? "✓ Selected" : "+ Select Service"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {filteredServices.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No services matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-2 text-sm font-bold text-red-600 hover:underline cursor-pointer"
              >
                Reset search filter
              </button>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Details Form & WhatsApp Handoff */}
        <div
          id="booking-details-form"
          ref={formSectionRef}
          className="scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5"
        >
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
            <div className="bg-[#0B0F17] px-5 py-4 text-white sm:px-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                  <WhatsAppIcon className="h-4 w-4 text-green-400" />
                  Direct WhatsApp Booking
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
                  {selectedServices.length} item
                  {selectedServices.length === 1 ? "" : "s"}
                </span>
              </div>
              <h3 className="mt-1 font-display text-lg font-extrabold">
                Enter Your Details &amp; Continue
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6" noValidate>
              {/* Selected Services Summary */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Selected in {category.shortName}
                  </span>
                </div>
                {selectedServices.length === 0 ? (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    No services selected yet. Tap one or more services on the
                    left to add them here.
                  </p>
                ) : (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedServices.map((item) => (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 ring-1 ring-slate-200"
                      >
                        <span className="max-w-[200px] truncate">{item.name}</span>
                        <button
                          type="button"
                          onClick={() => toggleService(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="ml-0.5 rounded p-0.5 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm font-medium text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="booking-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setFormError(null);
                  }}
                  placeholder="Enter your full name"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  value={customerPhone}
                  onChange={(e) => {
                    setCustomerPhone(e.target.value);
                    setFormError(null);
                  }}
                  placeholder="(848) 000-0000"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-vehicle"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Vehicle Year / Make / Model{" "}
                  <span className="font-normal normal-case text-slate-400">
                    (Optional)
                  </span>
                </label>
                <input
                  id="booking-vehicle"
                  type="text"
                  value={vehicleInfo}
                  onChange={(e) => setVehicleInfo(e.target.value)}
                  placeholder="e.g. 2021 Honda Accord"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Preferred Timing
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {TIMING_OPTIONS.map((option) => {
                    const isActive = preferredTiming === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPreferredTiming(option)}
                        className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? "border-slate-950 bg-slate-950 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Additional Notes{" "}
                  <span className="font-normal normal-case text-slate-400">
                    (Optional)
                  </span>
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any details, insurance info, or questions..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                />
              </div>

              <button
                type="submit"
                className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-green-600 px-5 text-base font-extrabold text-white shadow-lg shadow-green-700/25 transition-all hover:bg-green-700 active:scale-[0.99] cursor-pointer"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>{category.ctaButtonText}</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </button>

              <p className="text-center text-[11px] leading-relaxed text-slate-500">
                Clicking continues directly to WhatsApp{" "}
                <strong className="text-slate-700">{BUSINESS.phoneDisplay}</strong>{" "}
                with your selected service(s) pre-filled. No payment required.
              </p>

              {/* Confirmation & Popup-Blocker Fallback */}
              {submittedUrl && (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-4 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                    <div>
                      <p className="text-sm font-extrabold text-green-950">
                        Your WhatsApp request is ready!
                      </p>
                      <p className="mt-0.5 text-xs text-green-800">
                        If WhatsApp didn&apos;t open automatically, tap the
                        button below or copy the message.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-green-700 px-4 text-xs font-bold text-white hover:bg-green-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open WhatsApp Manually</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-green-300 bg-white px-4 text-xs font-bold text-green-900 hover:bg-green-100 cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copied ? "Copied!" : "Copy Message"}</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="border-t border-slate-100 pt-3 text-center">
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-red-600"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Prefer to talk? Call {BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Continue Bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur-lg lg:hidden"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {category.shortName}
            </span>
            <span className="block truncate text-sm font-extrabold text-slate-950">
              {selectedIds.length === 0
                ? "Tap services above"
                : `${selectedIds.length} service${
                    selectedIds.length === 1 ? "" : "s"
                  } selected`}
            </span>
          </div>
          <button
            type="button"
            onClick={scrollToForm}
            className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-bold text-white shadow-md transition-all active:scale-[0.98] cursor-pointer ${
              selectedIds.length > 0
                ? "bg-red-600 shadow-red-600/25"
                : "bg-slate-900"
            }`}
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
