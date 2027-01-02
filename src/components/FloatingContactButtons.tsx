"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageSquareText, PhoneCall } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { buildGeneralSmsUrl, buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingContactButtons() {
  const pathname = usePathname();

  // Hide mobile bottom bar on active step-by-step booking routes so it never overlaps the Continue bar
  const isActiveBookingRoute =
    (Boolean(pathname?.startsWith("/services/")) && pathname !== "/services/") ||
    pathname === "/book";

  return (
    <>
      {/* MOBILE (< md): Unmistakable Sticky Bottom Call + Text/SMS + WhatsApp Conversion Bar */}
      {!isActiveBookingRoute && (
        <div
          aria-label="Mobile Quick Contact Bar"
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-10px_28px_rgba(11,18,32,0.12)] backdrop-blur-md md:hidden"
          style={{
            paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))",
          }}
        >
          <div className="mx-auto grid max-w-md grid-cols-12 gap-2">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="col-span-6 flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 text-xs font-extrabold text-white shadow-sm active:scale-[0.98]"
            >
              <PhoneCall className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">Call {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={buildGeneralSmsUrl()}
              className="col-span-3 flex min-h-[46px] items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-2 text-xs font-extrabold text-slate-900 active:bg-slate-100"
            >
              <MessageSquareText className="h-4 w-4 shrink-0 text-blue-700" />
              <span>Text</span>
            </a>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${BUSINESS.phoneDisplay}`}
              className="col-span-3 flex min-h-[46px] items-center justify-center gap-1 rounded-xl bg-[#0B1220] px-2 text-xs font-extrabold text-white active:bg-slate-900"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-blue-400" />
              <span>Chat</span>
            </a>
          </div>
        </div>
      )}

      {/* DESKTOP (md+): Floating Bottom-Right Call + WhatsApp Pills */}
      <aside
        aria-label="Quick Call and WhatsApp Actions"
        className="pointer-events-none fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-2.5 md:flex"
      >
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
          title={`Call ${BUSINESS.phoneDisplay}`}
          className="pointer-events-auto group inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-slate-700/80 bg-[#0B1220] px-4.5 text-white shadow-[0_10px_25px_-5px_rgba(11,18,32,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-slate-900 active:scale-95"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
            <PhoneCall className="h-4 w-4" />
          </span>
          <span className="text-xs font-extrabold tracking-wide text-white">
            Call {BUSINESS.phoneDisplay}
          </span>
        </a>

        <a
          href={buildGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp with ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
          title={`WhatsApp ${BUSINESS.phoneDisplay}`}
          className="pointer-events-auto group inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-blue-400/30 bg-blue-700 px-5 text-white shadow-[0_12px_28px_-5px_rgba(29,78,216,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-800 active:scale-95"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="text-xs font-extrabold tracking-wide text-white">
            WhatsApp Us
          </span>
        </a>
      </aside>
    </>
  );
}
