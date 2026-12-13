import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  Phone,
  MapPin,
  Factory,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Islamabad Office & Taxila Factory",
  description:
    "Contact MS TAWAKKAL at 0313 5233677. Visit our customer-facing Islamabad office in Faisal Hills or our manufacturing plant at Market Ratta Sha, GT Road, Margalla, Taxila.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact MS TAWAKKAL | Islamabad Office & Taxila Factory",
    description:
      "Contact MS TAWAKKAL at 0313 5233677. Islamabad office in Faisal Hills and manufacturing plant on GT Road, Margalla, Taxila.",
    url: "/contact",
    siteName: "MS TAWAKKAL",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-brand-navy bg-blueprint-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-300 mb-5"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-white font-semibold">Contact Us</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[3px] w-8 bg-brand-red rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                Get In Touch
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Contact MS TAWAKKAL
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Reach our team directly by phone or WhatsApp, visit our
              customer-facing Islamabad office, or coordinate a visit to our
              Taxila manufacturing plant.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Direct Contact Sidebar */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-concrete-200 p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-brand-navy">
                  Send Us a Message
                </h2>
                <p className="mt-1.5 text-sm text-slate-body">
                  Looking for a detailed product quotation with quantity and
                  delivery site?{" "}
                  <Link
                    href="/quote"
                    className="font-semibold text-brand-red hover:underline"
                  >
                    Use our Request a Quote form
                  </Link>
                  .
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Right: Direct Contact Details Sidebar */}
            <aside className="lg:col-span-5 bg-brand-navy text-white rounded-2xl border-t-4 border-t-brand-red p-6 sm:p-8 space-y-6 shadow-md">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Direct Sales &amp; Enquiries
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-2 inline-flex items-center gap-2.5 text-2xl sm:text-3xl font-extrabold text-white hover:text-emerald-400 transition-colors"
                >
                  <Phone className="w-6 h-6 text-brand-red shrink-0" />
                  {BUSINESS.phoneDisplay}
                </a>
                <p className="mt-1 text-xs text-slate-300">
                  International format: {BUSINESS.phoneInternational}
                </p>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp Now
              </a>

              <div className="pt-4 border-t border-white/15 space-y-5">
                {/* Office */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Customer-Facing Office (Islamabad)
                    </p>
                    <p className="mt-1 text-sm text-white leading-relaxed">
                      {BUSINESS.office.fullAddress}
                    </p>
                    <a
                      href={BUSINESS.office.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:underline mt-1.5"
                    >
                      Open Office in Google Maps
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Factory */}
                <div className="flex items-start gap-3">
                  <Factory className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Manufacturing Location (Taxila)
                    </p>
                    <p className="mt-1 text-sm text-white leading-relaxed">
                      {BUSINESS.factory.fullAddress}
                    </p>
                    <a
                      href={BUSINESS.factory.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:underline mt-1.5"
                    >
                      Open Factory in Google Maps
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Two Verified Locations & Google Maps */}
      <section className="py-14 sm:py-20 bg-concrete-50 border-t border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red mb-2">
              Verified Locations
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Find Our Islamabad Office &amp; Taxila Factory
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {/* Islamabad Office Map Card */}
            <div className="bg-white rounded-2xl border border-concrete-200 overflow-hidden shadow-xs">
              <div className="p-6 border-b border-concrete-100">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-red bg-red-50 px-2.5 py-1 rounded mb-2">
                  Customer-Facing Office
                </span>
                <h3 className="text-lg font-bold text-brand-navy">
                  {BUSINESS.office.label}
                </h3>
                <p className="mt-1 text-sm text-slate-body">
                  {BUSINESS.office.fullAddress}
                </p>
              </div>
              <div className="aspect-[16/10] w-full bg-concrete-100">
                <iframe
                  title="MS TAWAKKAL Islamabad Office Map"
                  src={BUSINESS.office.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0 w-full h-full"
                />
              </div>
              <div className="p-4 bg-concrete-50 flex justify-end">
                <a
                  href={BUSINESS.office.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy hover:text-brand-red transition-colors"
                >
                  Open Directions in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Taxila Factory Map Card */}
            <div className="bg-white rounded-2xl border border-concrete-200 overflow-hidden shadow-xs">
              <div className="p-6 border-b border-concrete-100">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-green bg-emerald-50 px-2.5 py-1 rounded mb-2">
                  Manufacturing Location
                </span>
                <h3 className="text-lg font-bold text-brand-navy">
                  {BUSINESS.factory.name}
                </h3>
                <p className="mt-1 text-sm text-slate-body">
                  {BUSINESS.factory.fullAddress}
                </p>
              </div>
              <div className="aspect-[16/10] w-full bg-concrete-100">
                <iframe
                  title="MS TAWAKKAL Manufacturing Factory Map"
                  src={BUSINESS.factory.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0 w-full h-full"
                />
              </div>
              <div className="p-4 bg-concrete-50 flex justify-end">
                <a
                  href={BUSINESS.factory.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy hover:text-brand-green transition-colors"
                >
                  Open Directions in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
