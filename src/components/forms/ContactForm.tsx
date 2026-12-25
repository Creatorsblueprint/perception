"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE } from "@/src/content/site";
import { SERVICES } from "@/src/content/services";
import { AUDIENCES } from "@/src/content/audiences";
import { Button } from "@/src/components/ui/Button";
import { SpotlightCard } from "@/src/components/ui/SpotlightCard";
import { CustomSelect } from "@/src/components/ui/CustomSelect";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  consent?: string;
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

const AUDIENCE_OPTIONS = [
  { value: "", label: "Select profile (optional)" },
  ...AUDIENCES.map((item) => ({
    value: item.title,
    label: item.title,
  })),
];

const SERVICE_OPTIONS = [
  { value: "", label: "General Advisory" },
  ...SERVICES.map((item) => ({
    value: item.slug,
    label: item.title,
    meta: item.index,
  })),
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? "";
  const initialUrgent =
    searchParams.get("urgent") === "true" ||
    initialService === "crisis-management";

  const validService = SERVICES.some((s) => s.slug === initialService)
    ? initialService
    : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [audience, setAudience] = useState("");
  const [service, setService] = useState(validService);
  const [urgent, setUrgent] = useState(initialUrgent);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [composedPayload, setComposedPayload] = useState<{
    subject: string;
    body: string;
    mailtoHref: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  function selectMode(mode: "standard" | "urgent") {
    if (mode === "urgent") {
      setUrgent(true);
      if (!service) setService("crisis-management");
    } else {
      setUrgent(false);
    }
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your name or preferred alias.";
    if (!email.trim()) {
      next.email = "Please enter an email address.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone && (phone.length < 7 || phone.length > 15)) {
      next.phone = "Please enter a valid numeric phone number (7–15 digits).";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message =
        "Please provide a brief summary (at least 10 characters).";
    }
    if (!consent) {
      next.consent =
        "Please confirm you understand this initiates a confidential consultation inquiry.";
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot) return;

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const selectedServiceTitle =
      SERVICES.find((s) => s.slug === service)?.title ??
      "General Advisory / Not Sure";
    const selectedAudience = audience || "Not specified";

    const subjectPrefix = urgent ? "[URGENT] " : "";
    const subject = `${subjectPrefix}Private Consultation Inquiry — ${selectedServiceTitle}`;

    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone || "Not provided"}`,
      `Profile: ${selectedAudience}`,
      `Area of Interest: ${selectedServiceTitle}`,
      `Urgent Situation: ${urgent ? "Yes" : "No"}`,
      "",
      "Brief Summary:",
      message.trim(),
    ];
    const body = bodyLines.join("\n");

    const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    // Note: Static export uses mailto: handoff until a form backend (e.g. Formspree / Web3Forms) is connected.
    setComposedPayload({ subject, body, mailtoHref });
    window.location.href = mailtoHref;
  }

  async function handleCopy() {
    if (!composedPayload) return;
    const fullText = `To: ${SITE.email}\nSubject: ${composedPayload.subject}\n\n${composedPayload.body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setEmailCopied(false);
    }
  }

  return (
    <SpotlightCard className="border border-charcoal border-t-2 border-t-champagne/80 bg-navy/70 rounded-none p-5 sm:p-8 !overflow-visible">
      {composedPayload ? (
        <div className="space-y-5" role="status" aria-live="polite">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-champagne">
            Email Client Prompted
          </p>
          <h2 className="font-serif text-3xl text-ice">
            Complete Your Dispatch to {SITE.email}
          </h2>
          <p className="text-sm sm:text-base text-platinum leading-relaxed">
            Your inquiry is formatted and handed to your email app. Press Send
            to transmit it directly to our advisory desk.
          </p>

          <div className="border border-charcoal bg-midnight/80 p-4 text-xs font-mono text-platinum/90 whitespace-pre-wrap leading-relaxed break-words">
            {`To: ${SITE.email}\nSubject: ${composedPayload.subject}\n\n${composedPayload.body}`}
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
            <Button
              href={composedPayload.mailtoHref}
              external
              icon="arrow-up-right"
              className="w-full sm:w-auto"
            >
              Open Email Client Again
            </Button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2.5 h-[52px] px-6 border border-white/20 hover:border-champagne/70 text-ice hover:bg-champagne/10 font-sans text-xs uppercase tracking-[0.12em] transition-colors rounded-none w-full sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-champagne" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Details</span>
                </>
              )}
            </button>
          </div>

          <div className="pt-3 border-t border-charcoal flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-silver flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-champagne" aria-hidden="true" />
              {SITE.email}
            </span>
            <button
              type="button"
              onClick={() => setComposedPayload(null)}
              className="font-mono text-xs uppercase tracking-[0.12em] text-champagne hover:text-ice underline underline-offset-4"
            >
              Edit Details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="company-website">Website</label>
            <input
              id="company-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {/* Compact 2-Column Segmented Mode Switcher */}
          <div
            className="grid grid-cols-2 border border-white/[0.12] bg-midnight/40"
            role="group"
            aria-label="Inquiry priority"
          >
            <button
              type="button"
              aria-pressed={!urgent}
              onClick={() => selectMode("standard")}
              className={`py-2.5 px-3 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors rounded-none text-center ${
                !urgent
                  ? "bg-midnight text-ice border-b-2 border-champagne"
                  : "text-silver hover:text-ice border-b-2 border-transparent"
              }`}
            >
              Private Inquiry
            </button>
            <button
              type="button"
              aria-pressed={urgent}
              onClick={() => selectMode("urgent")}
              className={`py-2.5 px-3 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors rounded-none inline-flex items-center justify-center gap-1.5 border-l border-white/[0.1] ${
                urgent
                  ? "bg-midnight text-champagne-light border-b-2 border-champagne"
                  : "text-silver hover:text-ice border-b-2 border-transparent"
              }`}
            >
              <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Urgent Crisis</span>
            </button>
          </div>

          {urgent && (
            <p className="text-xs text-champagne-light bg-champagne/[0.06] border border-champagne/35 px-3 py-2 font-mono">
              [URGENT] prefix added for priority senior triage.
            </p>
          )}

          {/* Row 1: Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-silver mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Name or representative"
                className="w-full bg-midnight/60 border border-white/[0.12] focus:border-champagne px-3.5 py-2.5 text-sm sm:text-base text-ice placeholder:text-steel outline-none transition-colors rounded-none"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-silver mb-1.5"
              >
                Private Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="name@domain.com"
                className="w-full bg-midnight/60 border border-white/[0.12] focus:border-champagne px-3.5 py-2.5 text-sm sm:text-base text-ice placeholder:text-steel outline-none transition-colors rounded-none"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Phone (Digits Only) & I Am (Custom Dropdown) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-phone"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-silver mb-1.5"
              >
                Phone (Optional)
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={15}
                value={phone}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, "");
                  setPhone(digitsOnly);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="971501234567"
                className="w-full bg-midnight/60 border border-white/[0.12] focus:border-champagne px-3.5 py-2.5 text-sm sm:text-base text-ice placeholder:text-steel outline-none transition-colors rounded-none"
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-error" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <span
                id="contact-audience-label"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-silver mb-1.5"
              >
                I Am
              </span>
              <CustomSelect
                id="contact-audience"
                labelId="contact-audience-label"
                value={audience}
                onChange={setAudience}
                placeholder="Select profile (optional)"
                options={AUDIENCE_OPTIONS}
              />
            </div>
          </div>

          {/* Row 3: Area of Interest (Custom Dropdown) */}
          <div>
            <span
              id="contact-service-label"
              className="block font-mono text-[10px] uppercase tracking-[0.14em] text-silver mb-1.5"
            >
              Area of Interest
            </span>
            <CustomSelect
              id="contact-service"
              labelId="contact-service-label"
              value={service}
              onChange={setService}
              placeholder="General Advisory"
              options={SERVICE_OPTIONS}
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[10px] uppercase tracking-[0.14em] text-silver mb-1.5"
            >
              Brief Overview *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder="Share only what you are comfortable with prior to an NDA."
              className="w-full bg-midnight/60 border border-white/[0.12] focus:border-champagne px-3.5 py-2.5 text-sm sm:text-base text-ice placeholder:text-steel outline-none transition-colors resize-y rounded-none"
            />
            {errors.message && (
              <p className="mt-1.5 text-xs text-error" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          {/* Consent Disclaimer */}
          <div>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                }}
                className="mt-0.5 h-4 w-4 accent-champagne bg-midnight border-charcoal shrink-0"
              />
              <span className="text-xs sm:text-sm text-platinum leading-snug">
                I understand this composes a private email inquiry to{" "}
                <span className="text-ice">{SITE.email}</span> and does not
                establish an advisory engagement until confirmed in writing.
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1.5 text-xs text-error" role="alert">
                {errors.consent}
              </p>
            )}
          </div>

          {/* Submit Row */}
          <div className="pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-charcoal">
            <Button
              type="submit"
              icon="arrow-up-right"
              className="w-full sm:w-auto"
            >
              {urgent ? "Dispatch Urgent Inquiry" : "Book Private Consultation"}
            </Button>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-silver text-center sm:text-right">
              NDA available prior to disclosure
            </p>
          </div>

          {/* Compact Single-Line Direct Alternative */}
          <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3 text-[11px] font-mono">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 text-silver hover:text-champagne transition-colors"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-champagne shrink-0" aria-hidden="true" />
                  <span className="text-champagne">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">Copy {SITE.email}</span>
                </>
              )}
            </button>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group shrink-0 inline-flex items-center gap-1 uppercase tracking-[0.1em] text-platinum hover:text-champagne transition-colors"
            >
              <span>Instagram DM</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-champagne group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            </a>
          </div>
        </form>
      )}
    </SpotlightCard>
  );
}
