"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  Info,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";
import { PRODUCTS } from "@/data/products";

interface QuoteErrors {
  customerName?: string;
  phone?: string;
  product?: string;
  quantity?: string;
  deliveryLocation?: string;
}

export default function QuoteForm() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") || "";

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [product, setProduct] = useState(initialProduct);
  const [quantity, setQuantity] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [details, setDetails] = useState("");

  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "needs_config" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (initialProduct) {
      setProduct(initialProduct);
    }
  }, [initialProduct]);

  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

  function validate(): boolean {
    const next: QuoteErrors = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      next.customerName = "Please enter your name.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!product.trim()) {
      next.product = "Please select a concrete product.";
    }
    if (!quantity.trim()) {
      next.quantity = "Please specify the required quantity (approximate is fine).";
    }
    if (!deliveryLocation.trim() || deliveryLocation.trim().length < 3) {
      next.deliveryLocation =
        "Please enter your delivery area (e.g. Faisal Hills, Islamabad, Taxila).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildWhatsAppQuote(): string {
    const lines = [
      "Assalam-o-Alaikum MS TAWAKKAL,",
      "Quotation Request from Website:",
      `Customer Name: ${customerName.trim()}`,
      `Phone: ${phone.trim()}`,
    ];
    if (companyName.trim()) lines.push(`Company: ${companyName.trim()}`);
    lines.push(`Product Required: ${product.trim()}`);
    lines.push(`Required Quantity: ${quantity.trim()}`);
    lines.push(`Delivery Location: ${deliveryLocation.trim()}`);
    if (details.trim()) lines.push(`Additional Details: ${details.trim()}`);
    return lines.join("\n");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    if (!endpoint) {
      setStatus("needs_config");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          formType: "quotation",
          customerName: customerName.trim(),
          phone: phone.trim(),
          companyName: companyName.trim(),
          product: product.trim(),
          quantity: quantity.trim(),
          deliveryLocation: deliveryLocation.trim(),
          details: details.trim(),
        }),
      });
      if (!res.ok) {
        throw new Error(
          "Server returned an error while submitting your quotation request."
        );
      }
      setStatus("sent");
      setCustomerName("");
      setPhone("");
      setCompanyName("");
      setProduct("");
      setQuantity("");
      setDeliveryLocation("");
      setDetails("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to submit right now. Please send your quotation request on WhatsApp."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="quote-name"
            className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
          >
            Customer Name <span className="text-brand-red">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              if (errors.customerName)
                setErrors((prev) => ({ ...prev, customerName: undefined }));
            }}
            placeholder="Your full name"
            className={`w-full rounded-lg border px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20 ${
              errors.customerName
                ? "border-brand-red"
                : "border-concrete-300 focus:border-brand-navy"
            }`}
          />
          {errors.customerName && (
            <p className="mt-1 text-xs text-brand-red">{errors.customerName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-phone"
            className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
          >
            Phone / WhatsApp Number <span className="text-brand-red">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone)
                setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="03XX XXXXXXX"
            className={`w-full rounded-lg border px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20 ${
              errors.phone
                ? "border-brand-red"
                : "border-concrete-300 focus:border-brand-navy"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-brand-red">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="quote-company"
            className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
          >
            Company / Contractor Name (Optional)
          </label>
          <input
            id="quote-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company or project name"
            className="w-full rounded-lg border border-concrete-300 focus:border-brand-navy px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
          />
        </div>

        <div>
          <label
            htmlFor="quote-product"
            className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
          >
            Product Required <span className="text-brand-red">*</span>
          </label>
          <select
            id="quote-product"
            value={product}
            onChange={(e) => {
              setProduct(e.target.value);
              if (errors.product)
                setErrors((prev) => ({ ...prev, product: undefined }));
            }}
            className={`w-full rounded-lg border px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20 ${
              errors.product
                ? "border-brand-red"
                : "border-concrete-300 focus:border-brand-navy"
            }`}
          >
            <option value="">Select a concrete product</option>
            {PRODUCTS.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="Multiple Concrete Products">
              Multiple Concrete Products
            </option>
          </select>
          {errors.product && (
            <p className="mt-1 text-xs text-brand-red">{errors.product}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="quote-quantity"
            className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
          >
            Required Quantity <span className="text-brand-red">*</span>
          </label>
          <input
            id="quote-quantity"
            type="text"
            value={quantity}
            onChange={(e) => {
              setQuantity(e.target.value);
              if (errors.quantity)
                setErrors((prev) => ({ ...prev, quantity: undefined }));
            }}
            placeholder="e.g. 5,000 blocks / 2,500 sq.ft / 400 kerbstones"
            className={`w-full rounded-lg border px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20 ${
              errors.quantity
                ? "border-brand-red"
                : "border-concrete-300 focus:border-brand-navy"
            }`}
          />
          {errors.quantity && (
            <p className="mt-1 text-xs text-brand-red">{errors.quantity}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-location"
            className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
          >
            Delivery Location <span className="text-brand-red">*</span>
          </label>
          <input
            id="quote-location"
            type="text"
            value={deliveryLocation}
            onChange={(e) => {
              setDeliveryLocation(e.target.value);
              if (errors.deliveryLocation)
                setErrors((prev) => ({ ...prev, deliveryLocation: undefined }));
            }}
            placeholder="e.g. Faisal Hills, Sector B-17, Taxila, Wah Cantt"
            className={`w-full rounded-lg border px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20 ${
              errors.deliveryLocation
                ? "border-brand-red"
                : "border-concrete-300 focus:border-brand-navy"
            }`}
          />
          {errors.deliveryLocation && (
            <p className="mt-1 text-xs text-brand-red">
              {errors.deliveryLocation}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-details"
          className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
        >
          Additional Project Details (Optional)
        </label>
        <textarea
          id="quote-details"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Preferred dimensions, colors, delivery schedule, or any special notes..."
          className="w-full rounded-lg border border-concrete-300 focus:border-brand-navy px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
        />
      </div>

      {/* Status Messages */}
      {status === "sent" && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-sm text-emerald-900">
          <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Quotation Request Submitted</p>
            <p className="mt-0.5 text-xs text-emerald-800">
              Thank you. Our sales team has received your quotation details and
              will contact you promptly.
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-sm text-red-900">
          <AlertCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Submission Error</p>
            <p className="mt-0.5 text-xs text-red-800">{errorMessage}</p>
          </div>
        </div>
      )}

      {status === "needs_config" && (
        <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 space-y-3 text-sm text-amber-950">
          <div className="flex items-start gap-2.5">
            <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">
                Quotation details verified — send directly on WhatsApp
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-900">
                Direct email/server submission is not configured yet (add{" "}
                <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">
                  NEXT_PUBLIC_FORM_ENDPOINT
                </code>{" "}
                in <code className="font-mono">.env.local</code> to enable
                automated email routing). Your request has <strong>not</strong>{" "}
                been sent by email — click below to send your complete formatted
                quotation request directly to our WhatsApp sales desk:
              </p>
            </div>
          </div>
          <a
            href={getWhatsAppUrl(buildWhatsAppQuote())}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Send Formatted Quote Request via WhatsApp ({BUSINESS.phoneDisplay})
          </a>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 text-white text-sm font-semibold px-7 py-3.5 rounded-lg shadow-sm transition-colors"
        >
          <Send className="w-4 h-4" />
          {status === "submitting" ? "Submitting..." : "Submit Quotation Request"}
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-emerald-600 text-brand-green hover:bg-emerald-50 text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Quick WhatsApp Quote
        </a>
      </div>
    </form>
  );
}
