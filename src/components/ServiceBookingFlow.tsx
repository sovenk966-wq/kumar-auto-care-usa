"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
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
  buildServiceSmsUrl,
  buildServiceWhatsAppUrl,
  formatServiceBookingMessage,
} from "@/lib/whatsapp";
import { CategoryIcon } from "./CategoryIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface ServiceBookingFlowProps {
  category: ServiceCategory;
}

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

  // On mobile (< lg), show Step 1 (Select Services) FIRST; once user clicks Continue, switch cleanly to Step 2 (Details Form)!
  const [mobileStep, setMobileStep] = useState<"select" | "details">("select");
  const [query, setQuery] = useState("");
  const [serviceMode, setServiceMode] = useState<string>(SERVICE_MODES[0]);
  const [customerLocation, setCustomerLocation] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [vehicleInfo, setVehicleInfo] = useState("");
  const [preferredTiming, setPreferredTiming] = useState<string>("This Week");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSmsUrl, setSubmittedSmsUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const flowTopRef = useRef<HTMLDivElement>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);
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

  const goToMobileDetails = () => {
    if (selectedServices.length === 0) return;
    setFormError(null);
    setMobileStep("details");
    setTimeout(() => {
      flowTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 30);
  };

  const goBackToMobileServices = () => {
    setFormError(null);
    setMobileStep("select");
    setTimeout(() => {
      flowTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 30);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (selectedServices.length === 0) {
      setFormError(
        "Please select at least one service before continuing to WhatsApp."
      );
      setMobileStep("select");
      flowTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    if (!customerName.trim()) {
      setFormError(
        "Please enter your full name so our team knows who to ask for."
      );
      nameInputRef.current?.focus();
      return;
    }

    const phoneDigits = customerPhone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
      setFormError(
        "Please enter a valid phone number where we can reach you."
      );
      return;
    }

    const payload = {
      categoryName: category.name,
      selectedServices: selectedServices.map((s) => s.name),
      serviceMode,
      customerLocation: customerLocation.trim() || undefined,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      vehicleInfo: vehicleInfo.trim() || undefined,
      preferredTiming,
      notes: notes.trim() || undefined,
    };

    const whatsappUrl = buildServiceWhatsAppUrl(payload);
    const smsUrl = buildServiceSmsUrl(payload);
    const formattedMessage = formatServiceBookingMessage(payload);

    setSubmittedUrl(whatsappUrl);
    setSubmittedSmsUrl(smsUrl);
    setSubmittedMessage(formattedMessage);
    setCopied(false);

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

  return (
    <div
      id="booking-flow"
      ref={flowTopRef}
      className="scroll-mt-20 mx-auto max-w-7xl px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-16 lg:pt-8"
    >
      {/* Category Switcher Bar */}
      <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xs sm:mb-6 sm:p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
            Category
          </p>
          <Link
            href="/book"
            className="shrink-0 whitespace-nowrap text-xs font-bold text-blue-700 hover:underline"
          >
            Change / Wizard →
          </Link>
        </div>
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5">
          {SERVICE_CATEGORIES.map((cat) => {
            const isActive = cat.slug === category.slug;
            return (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}#booking-flow`}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-all sm:px-3.5 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? "border-blue-700 bg-blue-700 text-white shadow-xs"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-200 hover:bg-white hover:text-blue-700"
                }`}
              >
                <CategoryIcon name={cat.iconName} className="h-4 w-4" />
                <span>{cat.shortName}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Crisp, Zero-Truncation 3-Step Bar */}
      <div className="mb-5 grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xs sm:mb-8 sm:gap-4 sm:p-4">
        {[
          {
            step: 1,
            label: "Select Services",
            shortLabel: "Services",
            canClick: mobileStep === "details",
          },
          {
            step: 2,
            label: "Your Details",
            shortLabel: "Details",
            canClick: selectedServices.length > 0 && mobileStep === "select",
          },
          {
            step: 3,
            label: "Send on WhatsApp",
            shortLabel: "WhatsApp",
            canClick: false,
          },
        ].map(({ step, label, shortLabel, canClick }) => {
          const isComplete =
            (step === 1 &&
              (mobileStep === "details" || submittedUrl !== null)) ||
            (step === 2 && submittedUrl !== null);
          const isActive =
            (step === 1 && mobileStep === "select" && !submittedUrl) ||
            (step === 2 && mobileStep === "details" && !submittedUrl) ||
            (step === 3 && submittedUrl !== null);

          return (
            <button
              key={step}
              type="button"
              disabled={!canClick}
              onClick={() => {
                if (step === 1 && mobileStep === "details") {
                  goBackToMobileServices();
                } else if (step === 2 && selectedServices.length > 0) {
                  goToMobileDetails();
                }
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-left transition-colors sm:justify-start sm:gap-3 sm:px-3 ${
                isActive ? "bg-blue-50/80" : ""
              } ${canClick ? "cursor-pointer" : "cursor-default"}`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold transition-colors sm:h-8 sm:w-8 sm:text-xs ${
                  isComplete
                    ? "bg-[#0B1220] text-white"
                    : isActive
                      ? "bg-blue-700 text-white"
                      : "bg-slate-100 text-slate-500"
                }`}
              >
                {isComplete ? <Check className="h-3.5 w-3.5" /> : step}
              </span>
              <span
                className={`text-xs font-extrabold sm:text-sm ${
                  isActive
                    ? "text-blue-700"
                    : isComplete
                      ? "text-slate-950"
                      : "text-slate-500"
                }`}
              >
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{shortLabel}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Layout: Guided 2-Screen Step View on Mobile (< lg), Split 2-Column Dashboard on Desktop (lg+) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* STEP 1 COLUMN: Selectable Sub-Service Cards */}
        <div
          className={`lg:col-span-7 ${
            mobileStep === "details" ? "hidden lg:block" : "block"
          }`}
        >
          <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">
                Step 1 · Tap to Select
              </span>
              <h2 className="mt-0.5 font-display text-lg font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                Which service do you need?
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                You can select one or multiple options below.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <span
                className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                  selectedIds.length > 0
                    ? "bg-blue-700 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {selectedIds.length} selected
              </span>
              {selectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIds([]);
                    setSubmittedUrl(null);
                  }}
                  className="text-[11px] font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          {category.services.length > 6 && (
            <div className="relative mb-3.5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
              <input
                id="category-service-filter"
                name="filter"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${category.shortName.toLowerCase()} options...`}
                aria-label={`Filter ${category.name} services`}
                className="min-h-[46px] w-full rounded-2xl border border-slate-200 bg-white pl-10 pr-4 text-base text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
            </div>
          )}

          {/* Clean, Scannable Service Selection Cards */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3.5">
            {filteredServices.map((service) => {
              const isSelected = selectedIds.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-start gap-3.5 rounded-2xl border-2 p-4 text-left transition-all cursor-pointer sm:h-full sm:flex-col sm:p-5 ${
                    isSelected
                      ? "border-blue-700 bg-blue-50/70 shadow-md shadow-blue-900/5"
                      : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm"
                  }`}
                >
                  <div className="flex w-full items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                        isSelected
                          ? "border-blue-700 bg-blue-700 text-white"
                          : "border-slate-300 bg-white group-hover:border-blue-500"
                      }`}
                    >
                      {isSelected && (
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      )}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-display text-[15px] font-extrabold leading-snug ${
                            isSelected ? "text-blue-950" : "text-slate-950"
                          }`}
                        >
                          {service.name}
                        </span>
                      </div>

                      {service.highlight && (
                        <span
                          className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            isSelected
                              ? "bg-blue-700 text-white"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          <Sparkles className="h-2.5 w-2.5" />
                          {service.highlight}
                        </span>
                      )}

                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                        {service.description}
                      </p>

                      <span
                        className={`mt-2.5 inline-block text-[11px] font-extrabold uppercase tracking-wider ${
                          isSelected
                            ? "text-blue-700"
                            : "text-slate-400 group-hover:text-blue-700"
                        }`}
                      >
                        {isSelected ? "✓ Selected" : "+ Tap to Select"}
                      </span>
                    </div>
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
                className="mt-2 text-sm font-bold text-blue-700 hover:underline cursor-pointer"
              >
                Reset search filter
              </button>
            </div>
          )}
        </div>

        {/* STEP 2 COLUMN: Customer Details Form & WhatsApp Handoff */}
        <div
          id="booking-details-form"
          ref={formSectionRef}
          className={`scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5 ${
            mobileStep === "select" ? "hidden lg:block" : "block"
          }`}
        >
          {/* Mobile Back Button to edit services */}
          <div className="mb-3 lg:hidden">
            <button
              type="button"
              onClick={goBackToMobileServices}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-800 shadow-2xs active:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-blue-700" />
              <span>
                Back to Change Services ({selectedServices.length} Selected)
              </span>
            </button>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_12px_36px_-8px_rgba(15,23,42,0.1)]">
            <div className="bg-[#0B1220] px-5 py-5 text-white sm:px-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-400">
                  <WhatsAppIcon className="h-4 w-4 text-blue-400" />
                  Step 2 · Your Details
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
                  {selectedServices.length} selected
                </span>
              </div>
              <h3 className="mt-1 font-display text-lg font-extrabold">
                Enter Name &amp; Number to Continue
              </h3>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 p-5 sm:p-6"
              noValidate
            >
              {/* Selected Services Summary Card */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Selected in {category.shortName}
                  </span>
                  <button
                    type="button"
                    onClick={goBackToMobileServices}
                    className="text-[11px] font-bold text-blue-700 hover:underline lg:hidden cursor-pointer"
                  >
                    + Add More
                  </button>
                </div>
                {selectedServices.length === 0 ? (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                    Select one or more services on the left to add them to your
                    WhatsApp booking request.
                  </p>
                ) : (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedServices.map((item) => (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 ring-1 ring-blue-200"
                      >
                        <span className="max-w-[220px] truncate">
                          {item.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleService(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="ml-0.5 rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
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
                  className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-3 text-sm font-medium text-slate-900"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Home / Mobile Service vs Standard Preference */}
              <div>
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Service Preference (New Jersey, USA)
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {SERVICE_MODES.map((mode) => {
                    const isActive = serviceMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setServiceMode(mode)}
                        className={`flex min-h-[42px] items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-bold transition-all cursor-pointer ${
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
                  htmlFor="booking-location"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Your City / ZIP in New Jersey, USA{" "}
                  <span className="font-normal normal-case text-slate-400">
                    (Optional)
                  </span>
                </label>
                <input
                  id="booking-location"
                  name="location"
                  type="text"
                  autoComplete="address-level2"
                  value={customerLocation}
                  onChange={(e) => setCustomerLocation(e.target.value)}
                  placeholder="e.g. Edison, NJ 08820 / Home or Office"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Full Name <span className="text-blue-700">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="booking-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setFormError(null);
                  }}
                  placeholder="Enter your full name"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                >
                  Phone Number <span className="text-blue-700">*</span>
                </label>
                <input
                  id="booking-phone"
                  name="phone"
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
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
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
                  name="vehicle"
                  type="text"
                  value={vehicleInfo}
                  onChange={(e) => setVehicleInfo(e.target.value)}
                  placeholder="e.g. 2022 Honda Accord"
                  className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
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
                            ? "border-blue-700 bg-blue-700 text-white"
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
                  name="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any details, insurance carrier, or questions..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#0B1220] px-4 text-sm font-extrabold text-white shadow-sm transition-all hover:bg-slate-800"
                >
                  <Phone className="h-4.5 w-4.5 text-blue-400" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <button
                  type="submit"
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-blue-700 px-4 text-sm font-extrabold text-white shadow-lg shadow-blue-900/20 transition-all hover:bg-blue-800 active:scale-[0.99] cursor-pointer"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  <span>Send on WhatsApp</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <p className="text-center text-[11px] leading-relaxed text-slate-500">
                Call directly or send your pre-filled request via WhatsApp or
                SMS to <strong className="text-slate-700">{BUSINESS.phoneDisplay}</strong>.
              </p>

              {submittedUrl && (
                <div className="space-y-3 rounded-2xl border border-blue-200 bg-blue-50/80 p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                    <div>
                      <p className="text-sm font-extrabold text-slate-950">
                        Your booking message is ready!
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Don&apos;t use WhatsApp? Tap{" "}
                        <strong>Send via Text / SMS</strong> or call{" "}
                        <strong>{BUSINESS.phoneDisplay}</strong> directly.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 text-xs font-bold text-white hover:bg-blue-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open WhatsApp</span>
                    </a>
                    {submittedSmsUrl && (
                      <a
                        href={submittedSmsUrl}
                        className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-[#0B1220] px-3 text-xs font-bold text-white hover:bg-slate-800"
                      >
                        <span>Send via Text / SMS</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 text-xs font-bold text-slate-900 hover:bg-blue-50 cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copied ? "Copied!" : "Copy Message"}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* MOBILE SLIDE-UP CONTINUE BAR: Appears immediately at the bottom ONLY when >=1 service is selected in Step 1! */}
      {mobileStep === "select" && selectedServices.length > 0 && (
        <div
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-blue-200 bg-white px-4 py-3 shadow-[0_-12px_32px_rgba(15,23,42,0.14)] lg:hidden"
          style={{
            paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
          }}
        >
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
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
              onClick={goToMobileDetails}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 text-sm font-extrabold text-white shadow-md shadow-blue-900/20 transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
