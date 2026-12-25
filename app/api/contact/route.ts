import { Resend } from "resend";
import React from "react";
import { validateString, getErrorMessage } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export const POST = async (request: Request) => {
  const body = await request.json();
  const { senderEmail, message } = body;

  if (!validateString(senderEmail, 500)) {
    return Response.json({ error: "Invalid sender email" }, { status: 400 });
  }
  if (!validateString(message, 5000)) {
    return Response.json({ error: "Invalid message" }, { status: 400 });
  }

  if (!resend) {
    return Response.json(
      { error: "Email service is not configured" },
      { status: 500 }
    );
  }

  try {
    const data = await resend.emails.send({
      from: "Arham Saqeef <onboarding@resend.dev>",
      to: "nilufahmed@gmail.com",
      subject: "Message from contact form",
      replyTo: senderEmail,
      react: React.createElement(ContactFormEmail, {
        message: message,
        senderEmail: senderEmail,
      }),
    });

    return Response.json({ data });
  } catch (error) {
    return Response.json({ error: getErrorMessage(error) }, { status: 500 });
  }
};
