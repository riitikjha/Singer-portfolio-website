"use client";

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { artistProfile, bookingEventTypes } from "@/data/artist";

interface BookingFormState {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

export function BookingSection() {
  const [form, setForm] = useState<BookingFormState>({
    name: "",
    email: "",
    phone: "",
    eventType: bookingEventTypes[0],
    eventDate: "",
    location: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    forwarded: boolean;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name or organization.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.phone.trim().length < 7) {
      next.phone = "Please provide a valid phone or WhatsApp number.";
    }
    if (form.location.trim().length < 2) {
      next.location = "Please enter the event city or venue.";
    }
    if (form.message.trim().length < 8) {
      next.message = "Please share brief details about your event.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        forwarded?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setServerError(data.error ?? "Could not submit booking brief.");
      } else {
        setReceipt({
          referenceId: data.referenceId ?? "GVY-ENQUIRY",
          forwarded: Boolean(data.forwarded),
        });
      }
    } catch {
      setServerError(
        "Network error. You can send your brief directly via WhatsApp or Email."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(artistProfile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Gavaiya Live,\n\nI would like to enquire about booking Gavaiya:\n• Event Type: ${form.eventType}\n• Event Date: ${form.eventDate || "TBD"}\n• Location: ${form.location || "TBD"}\n• Contact Name: ${form.name || "Event Organizer"}\n• Phone: ${form.phone || "N/A"}\n\nMessage: ${form.message || "Looking forward to discussing availability."}`
  );
  const whatsappChatUrl = `${artistProfile.whatsappUrl}?text=${whatsappText}`;

  const mailtoSubject = encodeURIComponent(
    `Live Booking Enquiry: ${form.eventType} (${form.location || "Event"})`
  );
  const mailtoHref = `mailto:${artistProfile.email}?subject=${mailtoSubject}&body=${whatsappText}`;

  return (
    <section
      id="booking"
      className="relative bg-[#EDE7DC] py-24 text-[#0E0C0A] sm:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Concierge & Direct Call/WhatsApp/Email */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-[#7C2323]">
                06 · Event Booking &amp; Enquiries
              </p>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#0E0C0A] sm:text-5xl">
                Book Gavaiya Live
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E3730]">
                Available for concerts, destination weddings, corporate galas,
                cultural festivals, private shows, and curated brand
                collaborations.
              </p>

              {/* Event Scope Selector */}
              <div className="mt-8">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#574E44]">
                  Select Event Format
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {bookingEventTypes.map((type) => {
                    const active = form.eventType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, eventType: type }))
                        }
                        className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                          active
                            ? "bg-[#0E0C0A] text-[#EDE7DC]"
                            : "border border-[#0E0C0A]/20 bg-[#E2DACB]/80 text-[#0E0C0A] hover:border-[#0E0C0A]/55"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Direct Click-to-Call, WhatsApp & Email */}
            <div className="mt-10 space-y-3.5">
              {/* Clickable WhatsApp Chat */}
              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#0E0C0A]/15 bg-[#0E0C0A] p-5 text-[#F5F0E8] transition-colors hover:bg-[#1B1814]"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D99B52] text-[#080706]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D99B52]">
                      WhatsApp Direct
                    </p>
                    <p className="truncate text-sm font-medium">
                      Chat on WhatsApp · {artistProfile.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap font-mono-tech text-xs uppercase tracking-widest text-[#D99B52] transition-transform group-hover:translate-x-1">
                  Chat ↗
                </span>
              </a>

              {/* Clickable Call to Phone */}
              <a
                href={artistProfile.phoneHref}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#0E0C0A]/15 bg-[#E2DACB]/80 p-5 transition-colors hover:border-[#0E0C0A]/45"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0E0C0A]/25 text-[#0E0C0A]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#7C2323]">
                      Call Management
                    </p>
                    <p className="text-sm font-semibold text-[#0E0C0A]">
                      {artistProfile.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap font-mono-tech text-xs uppercase tracking-widest text-[#0E0C0A]">
                  Call ↗
                </span>
              </a>

              {/* Clickable Email + Copy */}
              <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#0E0C0A]/15 bg-[#E2DACB]/80 p-5 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${artistProfile.email}`}
                  className="flex min-w-0 items-center gap-4 hover:opacity-80"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0E0C0A]/25 text-[#0E0C0A]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#7C2323]">
                      Official Email
                    </p>
                    <p className="break-all text-sm font-semibold text-[#0E0C0A] sm:break-normal">
                      {artistProfile.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#0E0C0A]/25 bg-[#EDE7DC] px-3.5 py-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#0E0C0A] hover:bg-[#0E0C0A] hover:text-[#EDE7DC]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Booking Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#0E0C0A]/15 bg-[#F5F0E8] p-6 shadow-[0_28px_80px_rgba(14,12,10,0.08)] sm:p-10">
              {receipt ? (
                <div className="py-8 text-center sm:py-12">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0E0C0A] text-[#D99B52]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#7C2323]">
                    Reference · {receipt.referenceId}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#0E0C0A] sm:text-3xl">
                    {receipt.forwarded
                      ? "Enquiry Sent"
                      : "Booking Brief Ready"}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#3E3730]">
                    {receipt.forwarded
                      ? `Your enquiry for ${form.eventType} in ${form.location} has been delivered. You can also message Gavaiya Live directly on WhatsApp or Email below.`
                      : `Your enquiry for ${form.eventType} in ${form.location} has been validated. Complete direct delivery to ${artistProfile.email} or WhatsApp (+91 97379 23741) using the buttons below.`}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0E0C0A] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F0E8] hover:bg-[#7C2323]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D99B52]" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full border border-[#0E0C0A]/30 px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0C0A] hover:bg-[#E2DACB]"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="rounded-full px-4 py-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#574E44] underline underline-offset-4"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#574E44]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Your name or organization"
                        className="mt-2 w-full rounded-xl border border-[#0E0C0A]/20 bg-white/85 px-4 py-3 text-sm text-[#0E0C0A] placeholder:text-[#8E8477] focus:border-[#7C2323] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#7C2323]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#574E44]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@domain.com"
                        className="mt-2 w-full rounded-xl border border-[#0E0C0A]/20 bg-white/85 px-4 py-3 text-sm text-[#0E0C0A] placeholder:text-[#8E8477] focus:border-[#7C2323] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#7C2323]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#574E44]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-2 w-full rounded-xl border border-[#0E0C0A]/20 bg-white/85 px-4 py-3 text-sm text-[#0E0C0A] placeholder:text-[#8E8477] focus:border-[#7C2323] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#7C2323]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-event-type"
                        className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#574E44]"
                      >
                        Event Type
                      </label>
                      <select
                        id="booking-event-type"
                        value={form.eventType}
                        onChange={(e) =>
                          setForm({ ...form, eventType: e.target.value })
                        }
                        className="mt-2 w-full rounded-xl border border-[#0E0C0A]/20 bg-white/85 px-4 py-3 text-sm text-[#0E0C0A] focus:border-[#7C2323] focus:outline-none"
                      >
                        {bookingEventTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#574E44]"
                      >
                        Event Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={form.eventDate}
                        onChange={(e) =>
                          setForm({ ...form, eventDate: e.target.value })
                        }
                        className="mt-2 w-full rounded-xl border border-[#0E0C0A]/20 bg-white/85 px-4 py-3 text-sm text-[#0E0C0A] focus:border-[#7C2323] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-location"
                        className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#574E44]"
                      >
                        Location / Venue *
                      </label>
                      <input
                        id="booking-location"
                        type="text"
                        value={form.location}
                        onChange={(e) =>
                          setForm({ ...form, location: e.target.value })
                        }
                        aria-invalid={Boolean(errors.location)}
                        placeholder="City & venue"
                        className="mt-2 w-full rounded-xl border border-[#0E0C0A]/20 bg-white/85 px-4 py-3 text-sm text-[#0E0C0A] placeholder:text-[#8E8477] focus:border-[#7C2323] focus:outline-none"
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs text-[#7C2323]">
                          {errors.location}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#574E44]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="booking-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Tell us about your event, audience size, and musical vision..."
                      className="mt-2 w-full rounded-xl border border-[#0E0C0A]/20 bg-white/85 px-4 py-3 text-sm text-[#0E0C0A] placeholder:text-[#8E8477] focus:border-[#7C2323] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#7C2323]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <p className="rounded-xl border border-[#7C2323]/30 bg-[#7C2323]/10 px-4 py-2.5 text-xs text-[#7C2323]">
                      {serverError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#574E44]">
                      Gavaiya Live · Management Desk
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#0E0C0A] px-7 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F0E8] transition-colors hover:bg-[#7C2323] disabled:opacity-60"
                    >
                      <span>
                        {submitting ? "Preparing Brief..." : "Submit Enquiry"}
                      </span>
                      <Send className="h-3.5 w-3.5 text-[#D99B52]" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
