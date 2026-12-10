import { Info, Lightbulb, type LucideIcon, TriangleAlert } from "lucide-react";

import type { Callout } from "@/sanity/types";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/shared/components/ui/alert";

const TONES: Readonly<
  Record<Callout["tone"], Readonly<{ title: string; icon: LucideIcon }>>
> = {
  note: { title: "Note", icon: Info },
  tip: { title: "Tip", icon: Lightbulb },
  warning: { title: "Warning", icon: TriangleAlert },
};

export function CalloutBlock({
  tone,
  text,
}: Readonly<Pick<Callout, "tone" | "text">>) {
  const { title, icon: Icon } = TONES[tone];
  return (
    <Alert role="note" className="px-4 py-3 text-base">
      <Icon aria-hidden />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="text-base whitespace-pre-line">
        {text}
      </AlertDescription>
    </Alert>
  );
}
