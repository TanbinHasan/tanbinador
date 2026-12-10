import { Container } from "@/shared/components/layout/container";

export function SiteFooter({ name }: Readonly<{ name: string }>) {
  return (
    <footer className="print:hidden">
      <Container className="py-8">
        <p className="text-sm text-muted-foreground">&copy; {name}</p>
      </Container>
    </footer>
  );
}
