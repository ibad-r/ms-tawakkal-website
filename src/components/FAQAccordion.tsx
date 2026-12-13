"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FAQItem } from "@/data/faqs";

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const numberLabel = String(idx + 1).padStart(2, "0");

        return (
          <div
            key={item.question}
            className={`rounded-xl border transition-all duration-200 ${
              isOpen
                ? "bg-white border-concrete-200 border-l-4 border-l-brand-red shadow-sm"
                : "bg-white/70 border-concrete-200 hover:bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div className="flex items-start gap-3.5">
                <span className="font-mono text-xs font-bold text-brand-red mt-1 shrink-0">
                  {numberLabel}
                </span>
                <span className="text-sm sm:text-base font-bold text-brand-navy">
                  {item.question}
                </span>
              </div>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  isOpen
                    ? "bg-brand-red text-white"
                    : "bg-concrete-100 text-brand-navy"
                }`}
              >
                {isOpen ? (
                  <Minus className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </span>
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pl-12 text-sm text-slate-body leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
