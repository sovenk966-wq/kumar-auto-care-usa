import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Home, MapPin, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/data/business";

interface NewJerseyMapCardProps {
  compact?: boolean;
}

export function NewJerseyMapCard({ compact = false }: NewJerseyMapCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xs">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Info Panel */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-extrabold text-blue-700">
              <MapPin className="h-3.5 w-3.5" />
              <span>Service Location: New Jersey, USA</span>
            </span>

            <h3 className="mt-3.5 font-display text-2xl font-extrabold tracking-tight text-slate-950">
              Location: New Jersey, USA
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {BUSINESS.name} proudly serves drivers across{" "}
              <strong className="text-slate-900">all 21 counties in New Jersey, USA</strong>{" "}
              with convenient{" "}
              <strong className="text-slate-900">
                Home, Driveway, Office &amp; Mobile Service
              </strong>{" "}
              options plus full workshop &amp; DMV paperwork support.
            </p>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800">
                <Home className="h-4 w-4 shrink-0 text-blue-700" />
                <span>Home &amp; Doorstep Mobile Service Across NJ, USA</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800">
                <ShieldCheck className="h-4 w-4 shrink-0 text-blue-700" />
                <span>Central NJ · North NJ · South NJ (All 21 Counties)</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
            <Link
              href="/home-service"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-4 text-xs font-extrabold text-white transition-colors hover:bg-blue-800 sm:text-sm"
            >
              <span>Explore Home Service</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://www.google.com/maps/place/New+Jersey,+USA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-slate-900 transition-colors hover:border-blue-300 sm:text-sm"
            >
              <span>Open NJ Map</span>
              <ExternalLink className="h-3.5 w-3.5 text-blue-700" />
            </a>
          </div>
        </div>

        {/* Right Interactive Google Map Embed of New Jersey, USA */}
        <div
          className={`relative w-full border-t border-slate-200 bg-slate-100 lg:col-span-7 lg:border-l lg:border-t-0 ${
            compact ? "min-h-[280px]" : "min-h-[340px]"
          }`}
        >
          <iframe
            title="Kumar Auto Care USA — Service Location: New Jersey, USA"
            src="https://maps.google.com/maps?q=New%20Jersey,%20USA&t=&z=7&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
