import type { ReactNode } from "react";

import { Container } from "@/shared/components/layout/container";

export function PageStatus({
  title,
  description,
  action,
}: Readonly<{ title: string; description: string; action: ReactNode }>) {
  return (
    <Container className="flex flex-col items-start gap-4 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="max-w-prose text-muted-foreground">{description}</p>
      {action}
    </Container>
  );
}
