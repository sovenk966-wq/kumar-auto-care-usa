"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function MobileActionBar() {
  const pathname = usePathname();

  const isBookingPage =
    (pathname?.startsWith("/services/") && pathname !== "/services/") ||
    pathname === "/book";

  if (isBookingPage) {
    return null;
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur-lg md:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold text-slate-900 transition-colors active:bg-slate-100"
        >
          <Phone className="h-4 w-4 text-blue-700" />
          <span>Call Now</span>
        </a>
        <a
          href={buildGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-3 text-sm font-bold text-white shadow-sm transition-colors active:bg-blue-800"
        >
          <WhatsAppIcon className="h-4.5 w-4.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
