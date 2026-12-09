"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { captureAttribution, type Attribution } from "@/lib/analytics/attribution";
import { track } from "@/lib/analytics/track";
import { consentCopy, formCopy } from "@/lib/content";
import type { FieldErrors, LeadApiResult } from "@/lib/lead/types";
import { validateLead } from "@/lib/lead/validate";
import { cn } from "@/lib/utils";

const FIELD_IDS: Record<keyof FieldErrors, string> = {
  name: "lead-name",
  contactMethod: "lead-telegram",
  contactValue: "lead-contact",
  message: "lead-message",
  consent: "lead-consent",
};

type LeadFormProps = {
  submissionsOpen: boolean;
};

function writeAttribution(
  form: HTMLFormElement | null,
  attribution: Attribution,
) {
  if (!form) return;
  const values: Record<string, string> = {
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign,
    utm_content: attribution.utm_content,
    referrer: attribution.referrer,
  };
  for (const [name, value] of Object.entries(values)) {
    const field = form.elements.namedItem(name);
    if (field instanceof HTMLInputElement) field.value = value;
  }
}

export function LeadForm({ submissionsOpen }: LeadFormProps) {
  const hintId = useId();
  const [name, setName] = useState("");
  const [contactMethod, setContactMethod] = useState<"" | "telegram" | "email">(
    "",
  );
  const [contactValue, setContactValue] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    writeAttribution(formRef.current, captureAttribution());
  }, []);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    track("form_start");
  }

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSummary("");
    setErrorMessage("");

    const fresh = captureAttribution();
    writeAttribution(formRef.current, fresh);

    const result = validateLead({
      name,
      contactMethod,
      contactValue,
      message,
      consent,
      utmSource: fresh.utm_source,
      utmMedium: fresh.utm_medium,
      utmCampaign: fresh.utm_campaign,
      utmContent: fresh.utm_content,
      referrer: fresh.referrer,
    });

    if (!result.ok) {
      setErrors(result.fields);
      setSummary(formCopy.errorSummary);
      const first = (Object.keys(FIELD_IDS) as Array<keyof FieldErrors>).find(
        (key) => result.fields[key],
      );
      if (first) document.getElementById(FIELD_IDS[first])?.focus();
      return;
    }

    setErrors({});

    if (!submissionsOpen) {
      document.getElementById("form-closed")?.focus();
      return;
    }

    if (honeypot) {
      setStatus("error");
      setErrorMessage(formCopy.badRequest);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: result.lead.name,
          contactMethod: result.lead.contactMethod,
          contactValue: result.lead.contactValue,
          message: result.lead.message,
          consent: true,
          hp_website: honeypot,
          utm_source: result.lead.utmSource,
          utm_medium: result.lead.utmMedium,
          utm_campaign: result.lead.utmCampaign,
          utm_content: result.lead.utmContent,
          referrer: result.lead.referrer,
        }),
      });
      const data = (await response.json()) as LeadApiResult;
      if (data.ok) {
        track("form_submit_success");
        setStatus("success");
        document.getElementById("form-status")?.focus();
        return;
      }
      if (data.error === "validation" && data.fields) {
        setStatus("idle");
        setErrors(data.fields);
        setSummary(data.message);
        return;
      }
      if (data.error === "disabled") {
        setStatus("idle");
        document.getElementById("form-closed")?.focus();
        return;
      }
      setStatus("error");
      setErrorMessage(data.message || formCopy.generic);
      document.getElementById("form-status")?.focus();
    } catch {
      setStatus("error");
      setErrorMessage(formCopy.network);
      document.getElementById("form-status")?.focus();
    }
  }

  const contactLabel =
    contactMethod === "email"
      ? formCopy.emailLabel
      : contactMethod === "telegram"
        ? formCopy.telegramLabel
        : formCopy.contactLabel;

  return (
    <Card className="border-border shadow-[0_12px_32px_-12px_rgba(19,40,68,0.12)]">
      <CardContent className="p-6 sm:p-8">
        <form
          ref={formRef}
          className="space-y-5"
          onSubmit={onSubmit}
          onFocus={markStarted}
          noValidate
          aria-busy={status === "submitting"}
        >
          {submissionsOpen ? null : (
            <div
              id="form-closed"
              tabIndex={-1}
              role="status"
              className="flex items-start gap-3 rounded-xl border border-brand-navy/20 bg-secondary/70 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-navy"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-semibold text-brand-navy">
                  {formCopy.disabledTitle}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {formCopy.disabled}
                </p>
              </div>
            </div>
          )}

          {status === "success" ? (
            <div
              id="form-status"
              tabIndex={-1}
              role="status"
              className="flex flex-col items-start gap-3 rounded-xl border border-brand-emerald/30 bg-brand-emerald-soft/75 p-6 focus:outline-none"
            >
              <CheckCircle2
                className="h-7 w-7 text-brand-emerald"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-display text-xl font-bold text-brand-navy">
                  {formCopy.successTitle}
                </p>
                <p className="text-sm leading-relaxed text-foreground">
                  {formCopy.success}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div
                id="form-status"
                tabIndex={-1}
                role="status"
                aria-live="polite"
              >
                {summary || status === "error" ? (
                  <div className="flex items-center gap-2.5 rounded-xl border border-destructive/30 bg-destructive/8 px-3.5 py-2.5 text-sm font-medium text-destructive">
                    <AlertCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{status === "error" ? errorMessage : summary}</span>
                  </div>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lead-name">
                  {formCopy.nameLabel}
                  <span className="text-destructive" aria-hidden="true">
                    {" "}
                    *
                  </span>
                </Label>
                <Input
                  id="lead-name"
                  name="name"
                  autoComplete="name"
                  maxLength={80}
                  placeholder={formCopy.namePlaceholder}
                  value={name}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "lead-name-error" : undefined}
                  onChange={(event) => {
                    setName(event.target.value);
                    clearError("name");
                  }}
                />
                {errors.name ? (
                  <p
                    className="text-xs font-medium text-destructive"
                    id="lead-name-error"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <fieldset
                className="space-y-2 border-0 p-0"
                aria-describedby={
                  errors.contactMethod ? "lead-method-error" : undefined
                }
              >
                <legend className="text-sm font-semibold text-foreground">
                  {formCopy.contactLegend}
                  <span className="text-destructive" aria-hidden="true">
                    {" "}
                    *
                  </span>
                </legend>
                <RadioGroup
                  value={contactMethod}
                  onValueChange={(value) => {
                    if (value === "telegram" || value === "email") {
                      setContactMethod(value);
                      clearError("contactMethod");
                      clearError("contactValue");
                    }
                  }}
                  className="grid grid-cols-2 gap-3 pt-1"
                >
                  <label
                    htmlFor="lead-telegram"
                    className={cn(
                      "flex h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 text-sm font-medium transition-all",
                      contactMethod === "telegram"
                        ? "border-primary bg-brand-navy/5 text-brand-navy shadow-2xs ring-1 ring-primary"
                        : "border-input bg-card text-foreground hover:bg-secondary/50",
                    )}
                  >
                    <RadioGroupItem value="telegram" id="lead-telegram" />
                    <span>{formCopy.telegram}</span>
                  </label>

                  <label
                    htmlFor="lead-email"
                    className={cn(
                      "flex h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 text-sm font-medium transition-all",
                      contactMethod === "email"
                        ? "border-primary bg-brand-navy/5 text-brand-navy shadow-2xs ring-1 ring-primary"
                        : "border-input bg-card text-foreground hover:bg-secondary/50",
                    )}
                  >
                    <RadioGroupItem value="email" id="lead-email" />
                    <span>{formCopy.email}</span>
                  </label>
                </RadioGroup>
                {errors.contactMethod ? (
                  <p
                    className="text-xs font-medium text-destructive"
                    id="lead-method-error"
                  >
                    {errors.contactMethod}
                  </p>
                ) : null}
              </fieldset>

              <div className="space-y-2">
                <Label htmlFor="lead-contact">
                  {contactLabel}
                  <span className="text-destructive" aria-hidden="true">
                    {" "}
                    *
                  </span>
                </Label>
                <Input
                  id="lead-contact"
                  name="contactValue"
                  inputMode={contactMethod === "email" ? "email" : "text"}
                  autoComplete={contactMethod === "email" ? "email" : "off"}
                  placeholder={
                    contactMethod === "email"
                      ? formCopy.emailPlaceholder
                      : formCopy.telegramPlaceholder
                  }
                  maxLength={254}
                  value={contactValue}
                  aria-invalid={errors.contactValue ? true : undefined}
                  aria-describedby={
                    errors.contactValue ? "lead-contact-error" : undefined
                  }
                  onChange={(event) => {
                    setContactValue(event.target.value);
                    clearError("contactValue");
                  }}
                />
                {errors.contactValue ? (
                  <p
                    className="text-xs font-medium text-destructive"
                    id="lead-contact-error"
                  >
                    {errors.contactValue}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lead-message">{formCopy.messageLabel}</Label>
                <Textarea
                  id="lead-message"
                  name="message"
                  rows={4}
                  maxLength={2000}
                  placeholder={formCopy.messagePlaceholder}
                  value={message}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={`${hintId}${errors.message ? " lead-message-error" : ""}`}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    clearError("message");
                  }}
                />
                <p className="text-xs text-muted-foreground" id={hintId}>
                  {formCopy.messageHint}
                </p>
                {errors.message ? (
                  <p
                    className="text-xs font-medium text-destructive"
                    id="lead-message-error"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="lead-consent"
                    checked={consent}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={
                      errors.consent
                        ? "lead-consent-error consent-note"
                        : "consent-note"
                    }
                    onCheckedChange={(checked) => {
                      setConsent(checked === true);
                      clearError("consent");
                    }}
                    className="mt-0.5"
                  />
                  <label
                    htmlFor="lead-consent"
                    className="cursor-pointer text-xs leading-relaxed text-foreground sm:text-sm"
                  >
                    {consentCopy.text}{" "}
                    <Link
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-navy-deep"
                    >
                      {consentCopy.link}
                      <span className="sr-only">
                        {" "}
                        (откроется в новой вкладке)
                      </span>
                    </Link>
                    <span className="text-destructive" aria-hidden="true">
                      {" "}
                      *
                    </span>
                  </label>
                </div>
                <p
                  className="pl-8 text-[11px] leading-relaxed text-muted-foreground"
                  id="consent-note"
                >
                  {consentCopy.temporaryNote}
                </p>
                {errors.consent ? (
                  <p
                    className="pl-8 text-xs font-medium text-destructive"
                    id="lead-consent-error"
                  >
                    {errors.consent}
                  </p>
                ) : null}
              </div>

              <div
                className="pointer-events-none fixed -left-[10000px] h-px w-px overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor="hp-website">Сайт</label>
                <input
                  id="hp-website"
                  name="hp_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <input type="hidden" name="utm_source" defaultValue="" />
              <input type="hidden" name="utm_medium" defaultValue="" />
              <input type="hidden" name="utm_campaign" defaultValue="" />
              <input type="hidden" name="utm_content" defaultValue="" />
              <input type="hidden" name="referrer" defaultValue="" />

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>{formCopy.submitting}</span>
                  </>
                ) : (
                  <>
                    <span>{formCopy.submit}</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>

              <noscript>
                <p className="text-xs text-muted-foreground">
                  {formCopy.noscript}
                </p>
              </noscript>
            </>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
