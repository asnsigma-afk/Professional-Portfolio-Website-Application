"use server";

import React from "react";
import { Resend } from "resend";
import { checkBotId } from "botid/server";
import { validateEmail, validateString, getErrorMessage } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

export const sendEmail = async (formData: FormData) => {
  try {
    const verification = await checkBotId();
    if (verification.isBot) {
      return { error: "Access denied" };
    }
  } catch (error: unknown) {
    // Do not break the contact form when BotID is not configured.
    console.error("BotID check failed:", getErrorMessage(error));
  }

  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");

  // simple server-side validation
  if (!validateEmail(senderEmail, 500)) {
    return {
      error: "Invalid sender email",
    };
  }
  if (!validateString(message, 5000)) {
    return {
      error: "Invalid message",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return {
      error: "Email service is not configured. Please add a RESEND_API_KEY.",
    };
  }

  let resend;
  try {
    resend = new Resend(apiKey.trim());
  } catch (error: unknown) {
    return {
      error: getErrorMessage(error),
    };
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
      return {
        error: getErrorMessage(error),
      };
    }

    return {
      data,
    };
  } catch (error: unknown) {
    return {
      error: getErrorMessage(error),
    };
  }
};
