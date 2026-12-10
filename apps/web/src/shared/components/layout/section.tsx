import type { ComponentType, ReactNode } from "react";

type HeadingLevel = 2 | 3;

type SectionProps = Readonly<{
  id: string;
  title: string;
  level?: HeadingLevel;
}>;

const LEVEL_STYLES: Readonly<
  Record<
    HeadingLevel,
    Readonly<{ section: string; heading: string; body: string }>
  >
> = {
  2: {
    section: "scroll-mt-8 py-10",
    heading: "text-xl font-semibold tracking-tight",
    body: "mt-6",
  },
  3: { section: "scroll-mt-8", heading: "font-medium", body: "mt-4" },
};

export function Section({
  id,
  title,
  level = 2,
  children,
}: SectionProps & Readonly<{ children: ReactNode }>) {
  const Heading = `h${level}` as const;
  const styles = LEVEL_STYLES[level];
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <Heading id={headingId} className={styles.heading}>
        {title}
      </Heading>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

export function EntriesSection<T>({
  entries,
  list: List,
  ...section
}: SectionProps &
  Readonly<{
    entries: readonly T[] | null;
    list: ComponentType<{ entries: readonly T[] }>;
  }>) {
  if (!entries?.length) {
    return null;
  }
  return (
    <Section {...section}>
      <List entries={entries} />
    </Section>
  );
}
