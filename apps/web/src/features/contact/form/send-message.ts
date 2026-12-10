"use server";

import { checkBotId } from "botid/server";
import { z } from "zod";

import { deliverMessage } from "@/features/contact/form/deliver-message";
import {
  messageSchema,
  type MessageValues,
  type SendMessageState,
} from "@/features/contact/form/message-schema";
import { serverEnv } from "@/shared/lib/env.server";

function readValues(formData: FormData): MessageValues {
  const read = (field: keyof MessageValues) => {
    const value = formData.get(field);
    return typeof value === "string" ? value : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}

async function isBot(): Promise<boolean> {
  if (!serverEnv.VERCEL) {
    return false;
  }
  try {
    return (await checkBotId()).isBot;
  } catch (error) {
    console.error(
      `Contact form: BotID check failed (${error instanceof Error ? error.name : "unknown"}).`,
    );
    return true;
  }
}

export async function sendMessage(
  _previous: SendMessageState,
  formData: FormData,
): Promise<SendMessageState> {
  const values = readValues(formData);
  if (await isBot()) {
    return { status: "failed", values };
  }
  const parsed = messageSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "invalid",
      values,
      errors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  const sent = await deliverMessage(parsed.data);
  return sent ? { status: "sent" } : { status: "failed", values };
}
