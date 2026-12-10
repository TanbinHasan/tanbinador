import { z } from "zod";

export const MESSAGE_LIMITS = {
  nameMax: 100,
  messageMin: 10,
  messageMax: 5000,
} as const;

export const messageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(
      MESSAGE_LIMITS.nameMax,
      `Use at most ${MESSAGE_LIMITS.nameMax} characters.`,
    ),
  email: z.email("Enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(
      MESSAGE_LIMITS.messageMin,
      `Write at least ${MESSAGE_LIMITS.messageMin} characters.`,
    )
    .max(
      MESSAGE_LIMITS.messageMax,
      `Use at most ${MESSAGE_LIMITS.messageMax} characters.`,
    ),
});

export type MessageValues = z.input<typeof messageSchema>;
export type Message = z.output<typeof messageSchema>;

export type SendMessageState =
  | { status: "idle" }
  | {
      status: "invalid";
      values: MessageValues;
      errors: { [Field in keyof MessageValues]?: string[] };
    }
  | { status: "failed"; values: MessageValues }
  | { status: "sent" };
