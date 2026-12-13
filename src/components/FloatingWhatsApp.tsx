"use client";

import { useState } from "react";
import { MessageCircle, X, ArrowUpRight } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[310px] sm:w-[330px] bg-white rounded-2xl shadow-2xl border border-concrete-200 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="bg-brand-navy px-4 py-3.5 flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-whatsapp shrink-0" />
              <div>
                <p className="text-sm font-bold leading-tight">
                  {BUSINESS.name} Sales Desk
                </p>
                <p className="text-[11px] text-slate-300">
                  Direct WhatsApp Quotation Support
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp prompt"
              className="p-1 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 bg-concrete-50 space-y-3">
            <div className="bg-white rounded-xl p-3.5 border border-concrete-200 text-sm text-charcoal leading-relaxed shadow-xs">
              Assalam-o-Alaikum! Need pricing or available sizes for concrete
              blocks, kerbstones, tuff tiles, pavers, or water channels? Message
              our team directly on WhatsApp.
            </div>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-4 py-3 rounded-xl transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp ({BUSINESS.phoneDisplay})
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open WhatsApp enquiry widget"
        className="group inline-flex items-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white px-4 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold pr-1">
          WhatsApp Us
        </span>
      </button>
    </div>
  );
}
