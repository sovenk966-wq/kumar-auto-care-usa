"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Phone,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import {
  buildServiceWhatsAppUrl,
  formatServiceBookingMessage,
} from "@/lib/whatsapp";
import { CategoryIcon } from "./CategoryIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

const TIMING_OPTIONS = [
  "Today / Urgent",
  "Tomorrow",
  "This Week",
  "Just Need a Quote",
] as const;

export function BookingWizard() {
  const [selectedCategorySlug, setSelectedCategorySlug] = useState(
    SERVICE_CATEGORIES[0].slug
  );
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [vehicleInfo, setVehicleInfo] = useState("");
  const [preferredTiming, setPreferredTiming] = useState<string>("This Week");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [copied, setCopied] = useState(false);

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

  const handleSelectCategory = (slug: string) => {
    setSelectedCategorySlug(slug);
    setSelectedServiceIds([]);
    setSubmittedUrl(null);
    setError(null);
  };

  const toggleService = (id: string) => {
    setError(null);
    setSubmittedUrl(null);
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (selectedServices.length === 0) {
      setError("Please select at least one service in Step 2.");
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
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      vehicleInfo: vehicleInfo.trim() || undefined,
      preferredTiming,
      notes: notes.trim() || undefined,
    };

    const url = buildServiceWhatsAppUrl(payload);
    setSubmittedUrl(url);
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
    <div className="space-y-8">
      {/* STEP 1 CARD: Choose Division */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-700 text-sm font-extrabold text-white">
            1
          </span>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">
              Step 01
            </span>
            <h2 className="font-display text-xl font-extrabold text-slate-950">
              Select Your Automotive Division
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICE_CATEGORIES.map((cat) => {
            const isActive = cat.slug === selectedCategorySlug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleSelectCategory(cat.slug)}
                aria-pressed={isActive}
                className={`group flex flex-col overflow-hidden rounded-2xl border-2 p-2 text-left transition-all cursor-pointer ${
                  isActive
                    ? "border-blue-700 bg-blue-50/50 shadow-md"
                    : "border-slate-200 bg-white hover:border-blue-300"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-900">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 240px"
                    className="object-cover"
                  />
                </div>
                <div className="p-2.5">
                  <div className="flex items-center gap-2">
                    <CategoryIcon
                      name={cat.iconName}
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-blue-700" : "text-slate-600"
                      }`}
                    />
                    <span className="font-display text-sm font-extrabold text-slate-950">
                      {cat.shortName}
                    </span>
                  </div>
                  <span className="mt-1 block text-[11px] font-semibold text-slate-500">
                    {cat.services.length} services
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* STEP 2 & STEP 3 SPLIT */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* STEP 2 CARD: Select Specific Services */}
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-7 lg:col-span-7">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-700 text-sm font-extrabold text-white">
                2
              </span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">
                  Step 02 · {activeCategory.name}
                </span>
                <h2 className="font-display text-xl font-extrabold text-slate-950">
                  Choose Specific Service(s)
                </h2>
              </div>
            </div>
            <span className="rounded-full bg-[#0B1220] px-3 py-1 text-xs font-bold text-white">
              {selectedServices.length} selected
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                      ? "border-blue-700 bg-blue-50/60"
                      : "border-slate-200 bg-slate-50/50 hover:border-blue-300 hover:bg-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
                      isSelected
                        ? "border-blue-700 bg-blue-700 text-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                  <div>
                    <span className="block font-display text-sm font-bold text-slate-950">
                      {srv.name}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate-600">
                      {srv.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 3 CARD: Customer Details */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg lg:sticky lg:top-24 lg:col-span-5">
          <div className="bg-[#0B1220] px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold text-white">
                3
              </span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
                  Step 03 · Finalize Request
                </span>
                <h2 className="font-display text-lg font-extrabold">
                  Your Contact &amp; Vehicle Details
                </h2>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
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

            <div>
              <label
                htmlFor="wizard-vehicle"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Vehicle Info (Optional)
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
              <div className="grid grid-cols-2 gap-2">
                {TIMING_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPreferredTiming(opt)}
                    className={`min-h-[40px] rounded-xl border px-3 text-xs font-bold transition-all cursor-pointer ${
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

            <button
              type="submit"
              className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 text-base font-extrabold text-white shadow-lg shadow-blue-900/20 transition-all hover:bg-blue-800 cursor-pointer"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Continue to WhatsApp</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </button>

            {submittedUrl && (
              <div className="space-y-2.5 rounded-2xl border border-blue-200 bg-blue-50/80 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                  <CheckCircle2 className="h-4.5 w-4.5 text-blue-700" />
                  <span>WhatsApp request ready!</span>
                </div>
                <div className="flex gap-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0B1220] px-3 text-xs font-bold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 text-xs font-bold text-slate-900 cursor-pointer"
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
      </div>
    </div>
  );
}
