"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { PhoneCall } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingContactButtons() {
  const pathname = usePathname();

  // On mobile, hide floating dock during active step-by-step service booking so zero controls overlap
  const isActiveBookingRoute =
    (Boolean(pathname?.startsWith("/services/")) && pathname !== "/services/") ||
    pathname === "/book";

  return (
    <aside
      aria-label="Quick Call and WhatsApp Actions"
      className={`pointer-events-none fixed z-40 flex flex-col items-end ${
        isActiveBookingRoute ? "hidden md:flex" : "flex"
      } right-0 top-1/2 -translate-y-1/2 gap-2 md:bottom-6 md:right-6 md:top-auto md:translate-y-0 md:gap-2.5`}
    >
      {/* Direct Phone Call Button */}
      <a
        href={`tel:${BUSINESS.phoneTel}`}
        aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
        title={`Call ${BUSINESS.phoneDisplay}`}
        className="pointer-events-auto group inline-flex h-11 w-11 items-center justify-center rounded-l-2xl border border-r-0 border-slate-700/80 bg-[#0B1220]/95 text-white shadow-lg transition-all duration-200 hover:bg-slate-900 active:scale-95 md:h-12 md:w-auto md:gap-2.5 md:rounded-full md:border-r md:px-4.5"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
          <PhoneCall className="h-4 w-4" />
        </span>
        <span className="hidden text-xs font-extrabold tracking-wide text-white md:inline">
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
        className="pointer-events-auto group inline-flex h-11 w-11 items-center justify-center rounded-l-2xl border border-r-0 border-blue-400/30 bg-blue-700 text-white shadow-lg shadow-blue-900/35 transition-all duration-200 hover:bg-blue-800 active:scale-95 md:h-12 md:w-auto md:gap-2.5 md:rounded-full md:border-r md:px-5"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden text-xs font-extrabold tracking-wide text-white md:inline">
          WhatsApp Us
        </span>
      </a>
    </aside>
  );
}
