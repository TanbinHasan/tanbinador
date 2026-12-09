import "server-only";
import { z } from "zod";
import { parseEnv } from "./env";

export const serverEnv = parseEnv(
  z.object({
    SANITY_API_READ_TOKEN: z.string().min(1),
  }),
  {
    SANITY_API_READ_TOKEN: process.env.SANITY_API_READ_TOKEN,
  },
);
