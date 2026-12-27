import { Resend } from "resend";
import React from "react";
import { checkBotId } from "botid/server";
import { validateEmail, validateString, getErrorMessage } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

export const POST = async (request: Request) => {
  try {
    const verification = await checkBotId();
    if (verification.isBot) {
      return Response.json({ error: "Access denied" }, { status: 403 });
    }
  } catch (error: unknown) {
    // Do not return a 500 error when BotID is not configured.
    console.error("BotID check failed:", getErrorMessage(error));
  }

  let body: { senderEmail?: unknown; message?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }
  const { senderEmail, message } = body ?? {};

  if (!validateEmail(senderEmail, 500)) {
    return Response.json({ error: "Invalid sender email" }, { status: 400 });
  }
  if (!validateString(message, 5000)) {
    return Response.json({ error: "Invalid message" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return Response.json(
      { error: "Email service is not configured" },
      { status: 500 }
    );
  }

  let resend;
  try {
    resend = new Resend(apiKey.trim());
  } catch (error: unknown) {
    return Response.json({ error: getErrorMessage(error) }, { status: 500 });
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "Arham Saqeef <onboarding@resend.dev>",
      to: "nilufahmed@gmail.com",
      subject: "Message from contact form",
      replyTo: senderEmail,
      react: React.createElement(ContactFormEmail, {
        message: message,
        senderEmail: senderEmail,
      }),
    });

    if (error) {
      return Response.json({ error: getErrorMessage(error) }, { status: 500 });
    }

    return Response.json({ data });
  } catch (error) {
    return Response.json({ error: getErrorMessage(error) }, { status: 500 });
  }
};
