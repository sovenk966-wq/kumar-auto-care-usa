"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { PhoneCall } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingContactButtons() {
  const pathname = usePathname();

  // Shift higher on mobile when the category booking page's sticky bottom Continue bar is visible
  const hasMobileBottomBookingBar =
    Boolean(pathname?.startsWith("/services/")) && pathname !== "/services/";

  return (
    <aside
      aria-label="Quick Call and WhatsApp Actions"
      className={`fixed right-3.5 z-50 flex flex-col items-end gap-2.5 sm:right-6 ${
        hasMobileBottomBookingBar
          ? "bottom-24 lg:bottom-6"
          : "bottom-5 sm:bottom-6"
      }`}
    >
      {/* Direct Phone Call Button */}
      <a
        href={`tel:${BUSINESS.phoneTel}`}
        aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
        title={`Call ${BUSINESS.phoneDisplay}`}
        className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-700/80 bg-[#0B1220] text-white shadow-[0_10px_25px_-5px_rgba(11,18,32,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-slate-900 active:scale-95 sm:h-12 sm:w-auto sm:gap-2.5 sm:px-4.5"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
          <PhoneCall className="h-4 w-4" />
        </span>
        <span className="hidden text-xs font-extrabold tracking-wide text-white sm:inline">
          Call {BUSINESS.phoneDisplay}
        </span>
      </a>

      {/* Direct WhatsApp Button */}
      <a
        href={buildGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
        title={`WhatsApp ${BUSINESS.phoneDisplay}`}
        className="group relative inline-flex h-13 w-13 items-center justify-center rounded-full border border-blue-400/30 bg-blue-700 text-white shadow-[0_12px_28px_-5px_rgba(29,78,216,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-800 active:scale-95 sm:h-12 sm:w-auto sm:gap-2.5 sm:px-5"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0 sm:h-5 sm:w-5" />
        <span className="hidden text-xs font-extrabold tracking-wide text-white sm:inline">
          WhatsApp Us
        </span>
      </a>
    </aside>
  );
}
