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
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError(null);
            }}
            placeholder="Your name"
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Phone <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            inputMode="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setError(null);
            }}
            placeholder="(848) 000-0000"
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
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
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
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
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-950 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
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
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
        >
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setError(null);
          }}
          placeholder="How can we help you?"
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-950 placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="submit"
          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-green-600 px-5 text-sm font-extrabold text-white shadow-lg shadow-green-700/20 transition-all hover:bg-green-700 active:scale-[0.99] cursor-pointer sm:text-base"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Send on WhatsApp</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <a
          href={mailtoUrl}
          className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 text-sm font-bold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
        >
          <Mail className="h-4 w-4 text-red-600" />
          <span>Send via Email</span>
        </a>
      </div>

      {readyUrl && (
        <div className="flex flex-col gap-2 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-900 sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-4.5 w-4.5 text-green-600" />
            Ready to send on WhatsApp!
          </span>
          <a
            href={readyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-green-700 underline hover:text-green-800"
          >
            Open WhatsApp →
          </a>
        </div>
      )}
    </form>
  );
}
