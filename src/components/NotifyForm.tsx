"use client";

import { useState, type FormEvent } from "react";
import { weddingConfig } from "@/config/wedding";
import { validateNotifyPayload } from "@/lib/validation";
import { useLanguage } from "./LanguageProvider";

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

export function NotifyForm() {
  const { locale, content } = useLanguage();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<"name" | "contact", string>>
  >({});

  if (!weddingConfig.flags.enableNotifyForm) {
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    const validation = validateNotifyPayload({ name, contact }, locale);
    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors);
      setErrorMessage(validation.message);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: validation.data.name,
          contact: validation.data.contact,
          locale,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: Partial<Record<"name" | "contact", string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setErrorMessage(data.message || content.validation.genericError);
        setStatus("error");
        return;
      }

      setSubmittedName(validation.data.name);
      setName("");
      setContact("");
      setStatus("success");
    } catch {
      setErrorMessage(content.validation.networkError);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full max-w-md rounded-2xl border border-border bg-surface/90 p-6 text-center shadow-sm backdrop-blur-sm sm:p-8"
      >
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="font-serif text-2xl font-medium tracking-tight text-primary">
          {content.copy.notifySuccessTitle}, {submittedName}!
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {content.copy.notifySuccessMessage}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setSubmittedName("");
          }}
          className="mt-5 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border border-border px-4 py-2 text-xs font-medium tracking-wide text-muted transition-colors hover:border-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {content.copy.addAnotherGuestLabel}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-md rounded-2xl border border-border bg-surface/90 p-5 shadow-sm backdrop-blur-sm sm:p-7"
    >
      <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted">
        {content.copy.notifyPrompt}
      </p>

      <div className="space-y-3.5 text-left">
        <div>
          <label
            htmlFor="guest-name"
            className="mb-1.5 block text-xs font-medium tracking-wide text-primary"
          >
            {content.copy.nameLabel}
          </label>
          <input
            id="guest-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (fieldErrors.name) {
                setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            placeholder={content.copy.namePlaceholder}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "guest-name-error" : undefined}
            className="min-h-12 w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-base text-primary placeholder:text-muted/65 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
          />
          {fieldErrors.name ? (
            <p id="guest-name-error" className="mt-1.5 text-xs text-error">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="guest-contact"
            className="mb-1.5 block text-xs font-medium tracking-wide text-primary"
          >
            {content.copy.contactLabel}
          </label>
          <input
            id="guest-contact"
            name="contact"
            type="text"
            inputMode="email"
            autoComplete="email"
            required
            value={contact}
            onChange={(event) => {
              setContact(event.target.value);
              if (fieldErrors.contact) {
                setFieldErrors((prev) => ({ ...prev, contact: undefined }));
              }
            }}
            placeholder={content.copy.contactPlaceholder}
            aria-invalid={Boolean(fieldErrors.contact)}
            aria-describedby={
              fieldErrors.contact ? "guest-contact-error" : undefined
            }
            className="min-h-12 w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-base text-primary placeholder:text-muted/65 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
          />
          {fieldErrors.contact ? (
            <p id="guest-contact-error" className="mt-1.5 text-xs text-error">
              {fieldErrors.contact}
            </p>
          ) : null}
        </div>

        {errorMessage && !fieldErrors.name && !fieldErrors.contact ? (
          <p role="alert" className="text-center text-xs text-error">
            {errorMessage}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-1 inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-medium tracking-wider text-primary-foreground uppercase transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting"
            ? content.copy.notifySubmittingLabel
            : content.copy.notifySubmitLabel}
        </button>
      </div>
    </form>
  );
}
