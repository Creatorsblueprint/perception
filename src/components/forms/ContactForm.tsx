"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE } from "@/src/content/site";
import { SERVICES } from "@/src/content/services";
import { AUDIENCES } from "@/src/content/audiences";
import { Button } from "@/src/components/ui/Button";
import { SpotlightCard } from "@/src/components/ui/SpotlightCard";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  consent?: string;
}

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
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message =
        "Please provide a brief summary of how we can assist (at least 10 characters).";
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
      `Phone: ${phone.trim() || "Not provided"}`,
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
    <SpotlightCard className="border border-charcoal border-t-2 border-t-champagne/80 bg-navy/70 rounded-none p-6 sm:p-10 lg:p-11">
      {composedPayload ? (
        <div className="space-y-6" role="status" aria-live="polite">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-champagne">
            Email Client Prompted
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-ice">
            Complete Your Dispatch to {SITE.email}
          </h2>
          <p className="text-base text-platinum leading-relaxed">
            Your inquiry has been formatted and handed to your device&apos;s
            email application. Please press Send in your email client to
            transmit your message directly to our advisory desk.
          </p>

          <div className="border border-charcoal bg-midnight/80 p-5 text-xs font-mono text-platinum/90 whitespace-pre-wrap leading-relaxed break-words">
            {`To: ${SITE.email}\nSubject: ${composedPayload.subject}\n\n${composedPayload.body}`}
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-2">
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
                  <span>Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Inquiry Details</span>
                </>
              )}
            </button>
          </div>

          <div className="pt-4 border-t border-charcoal flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-silver flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-champagne" aria-hidden="true" />
              Direct email: {SITE.email}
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
        <form onSubmit={handleSubmit} noValidate className="space-y-7">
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

          {/* 2-Mode Architectural Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Inquiry priority">
            <button
              type="button"
              aria-pressed={!urgent}
              onClick={() => selectMode("standard")}
              className={`p-4 border text-left transition-colors rounded-none ${
                !urgent
                  ? "border-champagne bg-midnight text-ice"
                  : "border-white/10 bg-midnight/40 text-silver hover:border-white/25 hover:text-ice"
              }`}
            >
              <span
                className={`block font-mono text-[10px] uppercase tracking-[0.14em] ${
                  !urgent ? "text-champagne" : "text-silver"
                }`}
              >
                01 · Standard
              </span>
              <span className="block font-serif text-xl mt-1">
                Private Consultation
              </span>
            </button>

            <button
              type="button"
              aria-pressed={urgent}
              onClick={() => selectMode("urgent")}
              className={`p-4 border text-left transition-colors rounded-none ${
                urgent
                  ? "border-champagne bg-midnight text-ice"
                  : "border-white/10 bg-midnight/40 text-silver hover:border-white/25 hover:text-ice"
              }`}
            >
              <span
                className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                  urgent ? "text-champagne" : "text-silver"
                }`}
              >
                <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                <span>02 · Priority</span>
              </span>
              <span className="block font-serif text-xl mt-1">
                Urgent Crisis Desk
              </span>
            </button>
          </div>

          {urgent && (
            <div className="border border-champagne/40 bg-champagne/[0.06] px-4 py-3 flex items-start gap-3">
              <AlertTriangle
                className="w-4 h-4 text-champagne shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-ice leading-relaxed">
                Marked as <strong className="font-medium text-champagne-light">time-sensitive</strong>. Your subject line will be prefixed with <span className="font-mono text-[11px]">[URGENT]</span> for immediate senior triage.
              </p>
            </div>
          )}

          {/* Area of Interest — Tappable Sharp Architectural Chips */}
          <div>
            <p className="block font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-3">
              Area of Interest
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={service === ""}
                onClick={() => setService("")}
                className={`px-3.5 py-2.5 border text-left text-xs font-mono uppercase tracking-[0.1em] transition-colors rounded-none ${
                  service === ""
                    ? "border-champagne bg-champagne/10 text-ice"
                    : "border-white/[0.12] bg-midnight/40 text-silver hover:border-white/30 hover:text-ice"
                }`}
              >
                General Advisory
              </button>
              {SERVICES.map((item) => {
                const active = service === item.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setService(item.slug)}
                    className={`px-3.5 py-2.5 border text-left text-xs font-mono uppercase tracking-[0.08em] transition-colors rounded-none flex items-center justify-between gap-2 ${
                      active
                        ? "border-champagne bg-champagne/10 text-ice"
                        : "border-white/[0.12] bg-midnight/40 text-silver hover:border-white/30 hover:text-ice"
                    }`}
                  >
                    <span className="truncate">{item.title}</span>
                    <span
                      className={`text-[10px] shrink-0 ${
                        active ? "text-champagne" : "text-steel"
                      }`}
                    >
                      {item.index}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-2"
              >
                Full Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name or representative"
                className="w-full bg-midnight/60 border border-white/[0.12] focus:border-champagne px-4 py-3 text-base text-ice placeholder:text-steel outline-none transition-colors rounded-none"
              />
              {errors.name && (
                <p className="mt-2 text-xs text-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-2"
              >
                Private Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full bg-midnight/60 border border-white/[0.12] focus:border-champagne px-4 py-3 text-base text-ice placeholder:text-steel outline-none transition-colors rounded-none"
              />
              {errors.email && (
                <p className="mt-2 text-xs text-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            <div>
              <label
                htmlFor="contact-phone"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-2"
              >
                Phone (Optional)
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+971 ..."
                className="w-full bg-midnight/60 border border-white/[0.12] focus:border-champagne px-4 py-3 text-base text-ice placeholder:text-steel outline-none transition-colors rounded-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-audience"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-2"
              >
                I Am
              </label>
              <select
                id="contact-audience"
                name="audience"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                className="w-full bg-midnight/60 border border-white/[0.12] focus:border-champagne px-4 py-3 text-base text-ice outline-none transition-colors rounded-none"
              >
                <option value="" className="bg-navy">
                  Select profile (optional)
                </option>
                {AUDIENCES.map((item) => (
                  <option key={item.id} value={item.title} className="bg-navy">
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-2"
            >
              Brief Overview *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share only what you are comfortable with prior to an NDA."
              className="w-full bg-midnight/60 border border-white/[0.12] focus:border-champagne px-4 py-3 text-base text-ice placeholder:text-steel outline-none transition-colors resize-y rounded-none"
            />
            {errors.message && (
              <p className="mt-2 text-xs text-error" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          <div className="space-y-3.5 pt-1">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={urgent}
                onChange={(e) => setUrgent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-champagne bg-midnight border-charcoal shrink-0"
              />
              <span className="text-sm text-platinum">
                This is a time-sensitive or active reputational matter.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-champagne bg-midnight border-charcoal shrink-0"
              />
              <span className="text-sm text-platinum">
                I understand this composes a private email inquiry to{" "}
                <span className="text-ice">{SITE.email}</span> and does not
                establish an advisory engagement until confirmed in writing.
              </span>
            </label>
            {errors.consent && (
              <p className="text-xs text-error" role="alert">
                {errors.consent}
              </p>
            )}
          </div>

          <div className="pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-charcoal">
            <Button
              type="submit"
              icon="arrow-up-right"
              className="w-full sm:w-auto"
            >
              {urgent ? "Dispatch Urgent Inquiry" : "Book Private Consultation"}
            </Button>
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-silver text-center sm:text-right">
              NDA available prior to disclosure
            </p>
          </div>

          {/* Direct Alternative Bar */}
          <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 font-mono text-[11px] text-silver hover:text-champagne transition-colors text-left"
            >
              {emailCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-champagne shrink-0" aria-hidden="true" />
                  <span className="text-champagne">Copied {SITE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Copy {SITE.email}</span>
                </>
              )}
            </button>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-platinum hover:text-champagne transition-colors"
            >
              <span>Prefer Instagram DM?</span>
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
