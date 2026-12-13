import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";

interface FinalCTASectionProps {
  title?: string;
  subtitle?: string;
  whatsappMessage?: string;
}

export default function FinalCTASection({
  title = "Planning a Construction or Infrastructure Project?",
  subtitle = "Share your required concrete products, approximate quantities, and delivery site in Islamabad, Taxila, Wah Cantt, or Rawalpindi for a prompt quotation.",
  whatsappMessage,
}: FinalCTASectionProps) {
  return (
    <section className="relative bg-brand-navy bg-blueprint-grid text-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-red via-brand-red to-brand-green" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
              Direct Factory Supply
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-md transition-colors"
            >
              Request a Quotation
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp: {BUSINESS.phoneDisplay}
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors sm:hidden xl:inline-flex"
            >
              <Phone className="w-4 h-4 text-brand-red" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
