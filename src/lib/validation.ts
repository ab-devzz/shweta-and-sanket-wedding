import {
  DEFAULT_LOCALE,
  getLocalizedContent,
  type SupportedLocale,
} from "@/config/wedding";

export type ContactType = "email" | "whatsapp";

export interface NotifyPayload {
  name: string;
  contact: string;
}

export interface ValidatedNotifySubmission {
  name: string;
  contact: string;
  contactType: ContactType;
}

export type ValidationResult<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      fieldErrors: Partial<Record<"name" | "contact", string>>;
      message: string;
    };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Allows optional leading +, spaces, hyphens, and parentheses; requires 7-15 digits total.
const PHONE_CHARS_REGEX = /^\+?[\d\s().-]+$/;

export function detectContactType(rawContact: string): ContactType | null {
  const trimmed = rawContact.trim();
  if (!trimmed) return null;

  if (trimmed.includes("@")) {
    return EMAIL_REGEX.test(trimmed) ? "email" : null;
  }

  if (!PHONE_CHARS_REGEX.test(trimmed)) {
    return null;
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) {
    return null;
  }

  return "whatsapp";
}

export function normalizeContact(rawContact: string, type: ContactType): string {
  const trimmed = rawContact.trim();
  if (type === "email") {
    return trimmed.toLowerCase();
  }
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");
  return hasPlus ? `+${digits}` : digits;
}

export function validateNotifyPayload(
  input: Partial<NotifyPayload>,
  locale: SupportedLocale = DEFAULT_LOCALE
): ValidationResult<ValidatedNotifySubmission> {
  const messages = getLocalizedContent(locale).validation;
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const rawContact =
    typeof input.contact === "string" ? input.contact.trim() : "";

  const fieldErrors: Partial<Record<"name" | "contact", string>> = {};

  if (!name) {
    fieldErrors.name = messages.nameRequired;
  } else if (name.length < 2) {
    fieldErrors.name = messages.nameTooShort;
  } else if (name.length > 100) {
    fieldErrors.name = messages.nameTooLong;
  }

  const contactType = detectContactType(rawContact);
  if (!rawContact) {
    fieldErrors.contact = messages.contactRequired;
  } else if (!contactType) {
    fieldErrors.contact = messages.contactInvalid;
  }

  if (fieldErrors.name || fieldErrors.contact || !contactType) {
    return {
      ok: false,
      fieldErrors,
      message:
        fieldErrors.name || fieldErrors.contact || messages.invalidSubmission,
    };
  }

  return {
    ok: true,
    data: {
      name,
      contact: normalizeContact(rawContact, contactType),
      contactType,
    },
  };
}
