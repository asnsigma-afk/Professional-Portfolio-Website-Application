import React from "react";
import { headers } from "next/headers";
import { Resend } from "resend";
import { checkBotId } from "botid/server";
import { validateEmail, validateString, getErrorMessage } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

const CONTACT_TO =
  process.env.CONTACT_TO_EMAIL?.trim() || "nilufahmed@gmail.com";
const CONTACT_FROM =
  process.env.CONTACT_FROM_EMAIL?.trim() ||
  "Arham Saqeef <onboarding@resend.dev>";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

type RateBucket = { count: number; resetAt: number };

const globalForRateLimit = globalThis as typeof globalThis & {
  __contactRateLimit?: Map<string, RateBucket>;
};

const rateLimitStore =
  globalForRateLimit.__contactRateLimit ?? new Map<string, RateBucket>();
globalForRateLimit.__contactRateLimit = rateLimitStore;

export type ContactResult =
  | { ok: true }
  | { ok: false; status: number; error: string };

const GENERIC_ERROR =
  "Unable to send your message right now. Please try again later.";

async function getClientIp(): Promise<string> {
  try {
    const headerList = await headers();
    const forwardedFor = headerList.get("x-forwarded-for");
    if (forwardedFor) {
      return forwardedFor.split(",")[0]?.trim() || "unknown";
    }
    return headerList.get("x-real-ip")?.trim() || "unknown";
  } catch {
    return "unknown";
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  if (rateLimitStore.size > 1000) {
    for (const [key, bucket] of rateLimitStore) {
      if (bucket.resetAt <= now) rateLimitStore.delete(key);
    }
  }

  const bucket = rateLimitStore.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX;
}

export async function sendContactEmail({
  senderEmail,
  message,
}: {
  senderEmail: unknown;
  message: unknown;
}): Promise<ContactResult> {
  try {
    const verification = await checkBotId();
    if (verification.isBot) {
      return { ok: false, status: 403, error: "Access denied" };
    }
  } catch (error: unknown) {
    // Do not break the contact form when BotID is not configured.
    console.error("BotID check failed:", getErrorMessage(error));
  }

  if (!validateEmail(senderEmail, 500)) {
    return { ok: false, status: 400, error: "Invalid sender email" };
  }
  if (!validateString(message, 5000)) {
    return { ok: false, status: 400, error: "Invalid message" };
  }

  const ip = await getClientIp();
  if (isRateLimited(ip)) {
    return {
      ok: false,
      status: 429,
      error: "Too many messages. Please try again later.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    console.error("Contact form error: RESEND_API_KEY is not configured.");
    return { ok: false, status: 503, error: GENERIC_ERROR };
  }

  const resend = new Resend(apiKey.trim());

  try {
    const { error } = await resend.emails.send({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      subject: "Message from contact form",
      replyTo: senderEmail,
      react: React.createElement(ContactFormEmail, {
        message,
        senderEmail,
      }),
    });

    if (error) {
      console.error("Contact form email error:", getErrorMessage(error));
      return { ok: false, status: 500, error: GENERIC_ERROR };
    }

    return { ok: true };
  } catch (error: unknown) {
    console.error("Contact form email error:", getErrorMessage(error));
    return { ok: false, status: 500, error: GENERIC_ERROR };
  }
}
