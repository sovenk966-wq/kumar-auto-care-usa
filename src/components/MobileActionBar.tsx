"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function MobileActionBar() {
  const pathname = usePathname();

  // Hide on individual service booking pages so it never overlaps the booking sticky CTA
  const isCategoryBookingPage =
    pathname?.startsWith("/services/") && pathname !== "/services/";

  if (isCategoryBookingPage) {
    return null;
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#0B0F17]/95 px-3 py-2.5 backdrop-blur-lg md:hidden"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 text-sm font-bold text-white transition-colors active:bg-white/20"
        >
          <Phone className="h-4 w-4 text-amber-400" />
          <span>Call Now</span>
        </a>
        <a
          href={buildGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-green-600 px-3 text-sm font-bold text-white shadow-lg shadow-green-950/40 transition-colors active:bg-green-700"
        >
          <WhatsAppIcon className="h-4.5 w-4.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
