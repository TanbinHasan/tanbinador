"use client";

import "./globals.css";

import { PageStatus } from "@/shared/components/feedback/page-status";
import { Button } from "@/shared/components/ui/button";
import { ROOT_HTML_CLASS_NAME } from "@/shared/lib/root-html";

export default function GlobalError({
  retry,
}: Readonly<{ retry: () => void }>) {
  return (
    <html lang="en" className={ROOT_HTML_CLASS_NAME}>
      <body>
        <title>Something went wrong</title>
        <main>
          <PageStatus
            title="Something went wrong"
            description="The site failed to load. Try again, or come back later."
            action={<Button onClick={retry}>Try again</Button>}
          />
        </main>
      </body>
    </html>
  );
}
