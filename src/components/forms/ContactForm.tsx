"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Copy, Mail } from "lucide-react";
import { SITE } from "@/src/content/site";
import { SERVICES } from "@/src/content/services";
import { AUDIENCES } from "@/src/content/audiences";
import { Button } from "@/src/components/ui/Button";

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
      `Phone / WhatsApp: ${phone.trim() || "Not provided"}`,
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

  return (
    <div className="border border-charcoal bg-navy/60 p-7 sm:p-10 lg:p-12">
      {composedPayload ? (
        <div className="space-y-6" role="status" aria-live="polite">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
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

          <div className="border border-charcoal bg-midnight/80 p-5 text-xs font-mono text-platinum/90 whitespace-pre-wrap leading-relaxed">
            {`To: ${SITE.email}\nSubject: ${composedPayload.subject}\n\n${composedPayload.body}`}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href={composedPayload.mailtoHref} external>
              Open Email Client Again
            </Button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2.5 h-[52px] px-6 border border-silver/60 text-ice hover:bg-silver/10 font-sans text-xs uppercase tracking-[0.12em] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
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

          <div className="pt-4 border-t border-charcoal flex items-center justify-between">
            <span className="text-xs text-silver flex items-center gap-2">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              Direct email: {SITE.email}
            </span>
            <button
              type="button"
              onClick={() => setComposedPayload(null)}
              className="font-mono text-xs uppercase tracking-[0.12em] text-silver hover:text-ice underline underline-offset-4"
            >
              Edit Details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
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
                className="w-full bg-transparent border-b border-charcoal focus:border-ice py-3 text-base text-ice placeholder:text-steel outline-none transition-colors rounded-none"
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
                className="w-full bg-transparent border-b border-charcoal focus:border-ice py-3 text-base text-ice placeholder:text-steel outline-none transition-colors rounded-none"
              />
              {errors.email && (
                <p className="mt-2 text-xs text-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <label
                htmlFor="contact-phone"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-2"
              >
                Phone / WhatsApp (Optional)
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+971 ..."
                className="w-full bg-transparent border-b border-charcoal focus:border-ice py-3 text-base text-ice placeholder:text-steel outline-none transition-colors rounded-none"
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
                className="w-full bg-navy border-b border-charcoal focus:border-ice py-3 text-base text-ice outline-none transition-colors rounded-none"
              >
                <option value="">Select profile (optional)</option>
                {AUDIENCES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-silver mb-2"
            >
              Area of Interest
            </label>
            <select
              id="contact-service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full bg-navy border-b border-charcoal focus:border-ice py-3 text-base text-ice outline-none transition-colors rounded-none"
            >
              <option value="">General Advisory / Not Sure</option>
              {SERVICES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.index} — {item.title}
                </option>
              ))}
            </select>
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
              className="w-full bg-transparent border-b border-charcoal focus:border-ice py-3 text-base text-ice placeholder:text-steel outline-none transition-colors resize-y rounded-none"
            />
            {errors.message && (
              <p className="mt-2 text-xs text-error" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          <div className="space-y-4 pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={urgent}
                onChange={(e) => setUrgent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-silver bg-midnight border-charcoal"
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
                className="mt-1 h-4 w-4 accent-silver bg-midnight border-charcoal"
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

          <div className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-charcoal">
            <Button type="submit">{SITE.ctaLabel}</Button>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
              NDA available prior to disclosure
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
