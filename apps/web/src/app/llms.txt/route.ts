import { llmsTxt } from "@/features/llms-txt/llms-txt";

export async function GET(): Promise<Response> {
  return new Response(await llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
