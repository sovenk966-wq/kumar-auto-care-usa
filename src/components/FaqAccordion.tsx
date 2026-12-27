"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/business";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border bg-white transition-all ${
              isOpen
                ? "border-blue-300 shadow-md shadow-slate-900/5"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex min-h-[62px] w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer sm:px-6"
            >
              <span className="font-display text-base font-bold text-slate-950 sm:text-[17px]">
                {item.question}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
                  isOpen
                    ? "rotate-180 bg-blue-700 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-[15px]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
