import { Download } from "lucide-react";

import type { ResumeQueryResult } from "@/sanity/types";
import { Button } from "@/shared/components/ui/button";

type ResumePdf = NonNullable<NonNullable<ResumeQueryResult>["resumePdf"]>;

export function ResumePdfLink({ url, size }: Readonly<ResumePdf>) {
  const sizeInKb = Math.max(1, Math.round(size / 1024));
  return (
    <Button asChild variant="outline" className="print:hidden">
      <a href={`${url}?dl=`}>
        <Download />
        Download PDF ({sizeInKb} KB)
      </a>
    </Button>
  );
}
