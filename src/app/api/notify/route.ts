import { NextResponse } from "next/server";
import {
  DEFAULT_LOCALE,
  getLocalizedContent,
  isSupportedLocale,
  weddingConfig,
} from "@/config/wedding";
import { validateNotifyPayload } from "@/lib/validation";

/**
 * POST /api/notify
 *
 * Validates a guest's name and WhatsApp number or email.
 *
 * TODO: Connect your permanent notification store here:
 *   1. Google Sheets (e.g., via a Google Apps Script Web App URL in
 *      GOOGLE_SHEETS_WEBHOOK_URL, or the `googleapis` Sheets API)
 *   2. Database / CRM (e.g., Supabase, Vercel Postgres, Notion, or Airtable)
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, message: "Request body must be a JSON object." },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  const locale = isSupportedLocale(record.locale)
    ? record.locale
    : DEFAULT_LOCALE;
  const localized = getLocalizedContent(locale);

  const validation = validateNotifyPayload(
    {
      name: typeof record.name === "string" ? record.name : undefined,
      contact: typeof record.contact === "string" ? record.contact : undefined,
    },
    locale
  );

  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: validation.message,
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  const entry = {
    ...validation.data,
    locale,
    wedding: weddingConfig.blendName,
    submittedAt: new Date().toISOString(),
  };

  const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (sheetsWebhookUrl) {
    try {
      const webhookResponse = await fetch(sheetsWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });

      if (!webhookResponse.ok) {
        console.error(
          "[notify] Google Sheets webhook returned non-OK status:",
          webhookResponse.status
        );
        return NextResponse.json(
          { ok: false, message: localized.validation.genericError },
          { status: 502 }
        );
      }
    } catch (error) {
      console.error("[notify] Failed to post to Google Sheets webhook:", error);
      return NextResponse.json(
        { ok: false, message: localized.validation.genericError },
        { status: 502 }
      );
    }
  } else {
    // Fallback until GOOGLE_SHEETS_WEBHOOK_URL or final backend store is configured.
    console.info("[notify] Guest signup received:", entry);
  }

  return NextResponse.json(
    {
      ok: true,
      message: localized.copy.notifySuccessMessage,
    },
    { status: 201 }
  );
}
