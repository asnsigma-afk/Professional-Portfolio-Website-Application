"use server";

import { sendContactEmail } from "@/lib/contact";

type SendEmailResult =
  | { error: string; data?: undefined }
  | { error?: undefined; data: { ok: true } };

export const sendEmail = async (formData: FormData): Promise<SendEmailResult> => {
  const result = await sendContactEmail({
    senderEmail: formData.get("senderEmail"),
    message: formData.get("message"),
  });

  if (!result.ok) {
    return { error: result.error };
  }

  return { data: { ok: true } };
};
