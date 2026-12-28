"use client";

import React, { useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { SERVICE_CATEGORIES } from "@/data/services";
import { buildContactWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactWhatsAppForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [customerLocation, setCustomerLocation] = useState("");
  const [category, setCategory] = useState(SERVICE_CATEGORIES[0].name);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!message.trim()) {
      setError("Please let us know how we can help you.");
      return;
    }

    const url = buildContactWhatsAppUrl({
      name,
      phone,
      email,
      category,
      customerLocation,
      message,
    });
    setReadyUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const mailtoUrl = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `${category} Inquiry — ${name || "Website Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nCategory: ${category}\n\nMessage:\n${message}`
  )}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-slate-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Name <span className="text-blue-700">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError(null);
            }}
            placeholder="Your name"
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Phone <span className="text-blue-700">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setError(null);
            }}
            placeholder="(848) 000-0000"
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Email{" "}
            <span className="font-normal normal-case text-slate-400">
              (Optional)
            </span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
        </div>

        <div>
          <label
            htmlFor="contact-category"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Service Category
          </label>
          <select
            id="contact-category"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          >
            {SERVICE_CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.name}>
                {cat.name}
              </option>
            ))}
            <option value="General Inquiry">General Inquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-location"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
        >
          Your City / ZIP in New Jersey, USA{" "}
          <span className="font-normal normal-case text-slate-400">
            (Optional)
          </span>
        </label>
        <input
          id="contact-location"
          name="location"
          type="text"
          autoComplete="address-level2"
          value={customerLocation}
          onChange={(e) => setCustomerLocation(e.target.value)}
          placeholder="e.g. Edison, Newark, Jersey City, Cherry Hill, NJ"
          className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
        >
          Message <span className="text-blue-700">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setError(null);
          }}
          placeholder="How can we help you?"
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="submit"
          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 text-sm font-extrabold text-white shadow-lg shadow-blue-900/15 transition-all hover:bg-blue-800 active:scale-[0.99] cursor-pointer sm:text-base"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Send on WhatsApp</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <a
          href={mailtoUrl}
          className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 text-sm font-bold text-slate-900 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
        >
          <Mail className="h-4 w-4 text-blue-700" />
          <span>Send via Email</span>
        </a>
      </div>

      {readyUrl && (
        <div className="flex flex-col gap-2 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-sm text-slate-900 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4.5 w-4.5 text-blue-700" />
            Ready to send on WhatsApp!
          </span>
          <a
            href={readyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-blue-700 underline hover:text-blue-800"
          >
            Open WhatsApp →
          </a>
        </div>
      )}
    </form>
  );
}
