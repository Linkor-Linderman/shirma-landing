"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { captureAttribution, type Attribution } from "@/lib/analytics/attribution";
import { track } from "@/lib/analytics/track";
import { consentCopy, formCopy } from "@/lib/content";
import type { LeadApiResult } from "@/lib/lead/types";
import { normalizeEmail, normalizeTelegram } from "@/lib/lead/validate";

type LeadFormProps = {
  submissionsOpen: boolean;
};

function detectContact(
  raw: string,
): { method: "email" | "telegram"; value: string } | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const email = normalizeEmail(trimmed);
  if (email) return { method: "email", value: email };
  const telegram = normalizeTelegram(trimmed);
  if (telegram) return { method: "telegram", value: telegram };
  return null;
}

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
  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "preview-success"
  >("idle");
  const [submittedContact, setSubmittedContact] = useState("");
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

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const parsed = detectContact(contact);
    if (!parsed) {
      setError(formCopy.errorSummary);
      document.getElementById("pilot-contact")?.focus();
      return;
    }

    if (!consent) {
      setError(formCopy.errors.consent);
      document.getElementById("pilot-consent")?.focus();
      return;
    }

    if (honeypot) {
      setError(formCopy.badRequest);
      return;
    }

    const fresh = captureAttribution();
    writeAttribution(formRef.current, fresh);

    if (!submissionsOpen) {
      setSubmittedContact(parsed.value);
      setStatus("preview-success");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Пилот Ширмы",
          contactMethod: parsed.method,
          contactValue: parsed.value,
          message: "Запрос доступа к пилоту с лендинга",
          consent: true,
          hp_website: honeypot,
          utm_source: fresh.utm_source,
          utm_medium: fresh.utm_medium,
          utm_campaign: fresh.utm_campaign,
          utm_content: fresh.utm_content,
          referrer: fresh.referrer,
        }),
      });
      const data = (await response.json()) as LeadApiResult;
      if (data.ok) {
        track("form_submit_success");
        setSubmittedContact(parsed.value);
        setStatus("success");
        return;
      }
      if (data.error === "disabled") {
        setSubmittedContact(parsed.value);
        setStatus("preview-success");
        return;
      }
      setStatus("idle");
      setError(data.message || formCopy.generic);
    } catch {
      setStatus("idle");
      setError(formCopy.network);
    }
  }

  if (status === "success" || status === "preview-success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-5 text-left"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            strokeWidth={1.75}
            className="mt-0.5 h-5 w-5 shrink-0 text-[#0F764A]"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#065F46]">
              {formCopy.successTitle}:{" "}
              <span className="font-mono">{submittedContact}</span>
            </p>
            <p className="text-sm leading-relaxed text-[#065F46]/90">
              {formCopy.success}
            </p>
            {status === "preview-success" ? (
              <p className="font-mono text-[11px] text-[#065F46]/75">
                {formCopy.previewSuccessNote}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onFocus={markStarted}
      noValidate
      aria-busy={status === "submitting"}
      className="space-y-3"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor="pilot-contact" className="sr-only">
          Telegram или email
        </label>
        <Input
          id="pilot-contact"
          name="contactValue"
          type="text"
          autoComplete="email"
          placeholder={formCopy.contactPlaceholder}
          value={contact}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "pilot-contact-error" : undefined}
          onChange={(event) => {
            setContact(event.target.value);
            if (error) setError("");
          }}
          className="h-11 flex-1 font-mono text-sm"
        />

        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="h-11 shrink-0 px-5"
        >
          {status === "submitting" ? (
            <>
              <Loader2
                strokeWidth={1.75}
                className="h-4 w-4 animate-spin"
                aria-hidden="true"
              />
              <span>{formCopy.submitting}</span>
            </>
          ) : (
            <>
              <span>{formCopy.submit}</span>
              <ArrowRight strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>

      {error ? (
        <p
          id="pilot-contact-error"
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
        >
          <AlertCircle strokeWidth={1.75} className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}

      <div className="flex items-center gap-2 pt-0.5">
        <Checkbox
          id="pilot-consent"
          checked={consent}
          onCheckedChange={(checked) => {
            setConsent(checked === true);
            if (error) setError("");
          }}
          className="h-4 w-4"
        />
        <label
          htmlFor="pilot-consent"
          className="cursor-pointer text-xs text-[#525B65]"
        >
          {consentCopy.text} (
          <Link
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[#111827]"
          >
            {consentCopy.link}
          </Link>
          )
        </label>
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
    </form>
  );
}
