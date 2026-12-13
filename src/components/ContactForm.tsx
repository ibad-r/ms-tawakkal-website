"use client";

import { useState, type FormEvent } from "react";
import {
  Send,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  Info,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";

interface ContactErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "needs_config" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

  function validate(): boolean {
    const next: ContactErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!message.trim() || message.trim().length < 8) {
      next.message = "Please enter your enquiry or message.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildWhatsAppSummary(): string {
    const lines = [
      "Assalam-o-Alaikum MS TAWAKKAL,",
      "New Contact Enquiry from Website:",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ];
    if (subject.trim()) lines.push(`Subject: ${subject.trim()}`);
    lines.push(`Message: ${message.trim()}`);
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
          formType: "contact",
          name: name.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        throw new Error("Server returned an error while submitting your enquiry.");
      }
      setStatus("sent");
      setName("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to submit right now. Please contact us directly on WhatsApp."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
          >
            Full Name <span className="text-brand-red">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Your full name"
            className={`w-full rounded-lg border px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20 ${
              errors.name
                ? "border-brand-red"
                : "border-concrete-300 focus:border-brand-navy"
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-brand-red">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
          >
            Phone / WhatsApp Number <span className="text-brand-red">*</span>
          </label>
          <input
            id="contact-phone"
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

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
        >
          Subject (Optional)
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g., Factory visit, product samples, bulk supply enquiry"
          className="w-full rounded-lg border border-concrete-300 focus:border-brand-navy px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-1.5"
        >
          Message <span className="text-brand-red">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message)
              setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Tell us about your project, preferred products, or questions..."
          className={`w-full rounded-lg border px-4 py-3 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-brand-navy/20 ${
            errors.message
              ? "border-brand-red"
              : "border-concrete-300 focus:border-brand-navy"
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-brand-red">{errors.message}</p>
        )}
      </div>

      {/* Status Messages */}
      {status === "sent" && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-sm text-emerald-900">
          <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Enquiry Submitted Successfully</p>
            <p className="mt-0.5 text-xs text-emerald-800">
              Thank you for contacting MS TAWAKKAL. Our team will reach out to
              you shortly.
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
                Your message is validated — send instantly via WhatsApp
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-900">
                Automated email/server submission is not configured yet (set{" "}
                <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">
                  NEXT_PUBLIC_FORM_ENDPOINT
                </code>{" "}
                in <code className="font-mono">.env.local</code> to enable
                direct email delivery). Your message has{" "}
                <strong>not</strong> been sent by email, so please click below
                to send it directly to our WhatsApp desk right now:
              </p>
            </div>
          </div>
          <a
            href={getWhatsAppUrl(buildWhatsAppSummary())}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send This Message on WhatsApp ({BUSINESS.phoneDisplay})
          </a>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-sm transition-colors"
        >
          <Send className="w-4 h-4" />
          {status === "submitting" ? "Sending..." : "Send Enquiry"}
        </button>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-emerald-600 text-brand-green hover:bg-emerald-50 text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          Chat on WhatsApp Instead
        </a>
      </div>
    </form>
  );
}
