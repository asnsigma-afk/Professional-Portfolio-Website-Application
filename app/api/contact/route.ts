import { sendContactEmail } from "@/lib/contact";

export const POST = async (request: Request) => {
  let body: { senderEmail?: unknown; message?: unknown } | null;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const result = await sendContactEmail({
    senderEmail: body?.senderEmail,
    message: body?.message,
  });

  if (!result.ok) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  return Response.json({ data: { ok: true } });
};
