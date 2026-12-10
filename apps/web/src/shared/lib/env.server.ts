import "server-only";
import { z } from "zod";
import { parseEnv } from "./env";

export const serverEnv = parseEnv(
  z.object({
    SANITY_API_READ_TOKEN: z.string().min(1),
    SANITY_REVALIDATE_SECRET: z.string().min(32),
    RESEND_API_KEY: z.string().optional(),
    CONTACT_FROM_EMAIL: z.string().optional(),
    CONTACT_TO_EMAIL: z.string().optional(),
    // Set by Vercel only; BotID works only there, so it is skipped everywhere else.
    VERCEL: z.literal("1").optional(),
  }),
  {
    SANITY_API_READ_TOKEN: process.env.SANITY_API_READ_TOKEN,
    SANITY_REVALIDATE_SECRET: process.env.SANITY_REVALIDATE_SECRET,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    VERCEL: process.env.VERCEL,
  },
);
