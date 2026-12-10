import "server-only";
import { z } from "zod";

import type { Message } from "@/features/contact/form/message-schema";
import { serverEnv } from "@/shared/lib/env.server";

const RESEND_EMAILS_URL = "https://api.resend.com/emails";
const RESEND_TIMEOUT_MS = 10_000;
const resendResponseSchema = z.object({ id: z.string().min(1) });

export async function deliverMessage({
  name,
  email,
  message,
}: Message): Promise<boolean> {
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = serverEnv;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error("Contact form: Resend is not configured.");
    return false;
  }
  try {
    const response = await fetch(RESEND_EMAILS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL,
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n${name} <${email}>`,
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
    if (response.status !== 200) {
      console.error(`Contact form: Resend responded ${response.status}.`);
      return false;
    }
    return resendResponseSchema.safeParse(await response.json()).success;
  } catch (error) {
    console.error(
      `Contact form: Resend request failed (${error instanceof Error ? error.name : "unknown"}).`,
    );
    return false;
  }
}
