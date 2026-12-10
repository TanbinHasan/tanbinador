"use server";

import { z } from "zod";

import { deliverMessage } from "@/features/contact/form/deliver-message";
import {
  messageSchema,
  type MessageValues,
  type SendMessageState,
} from "@/features/contact/form/message-schema";

function readValues(formData: FormData): MessageValues {
  const read = (field: keyof MessageValues) => {
    const value = formData.get(field);
    return typeof value === "string" ? value : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}

export async function sendMessage(
  _previous: SendMessageState,
  formData: FormData,
): Promise<SendMessageState> {
  const values = readValues(formData);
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
