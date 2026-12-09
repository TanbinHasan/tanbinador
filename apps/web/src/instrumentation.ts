// Validates server-only env before the server accepts requests.
export async function register() {
  await import("./shared/lib/env.server");
}
