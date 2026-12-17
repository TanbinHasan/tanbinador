import { stegaClean } from "next-sanity";
import type { Thing, WithContext } from "schema-dts";

export function JsonLd<T extends Thing>({
  data,
}: Readonly<{ data: WithContext<T> }>) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escapes "<" so CMS text cannot close the script tag (XSS).
        __html: JSON.stringify(stegaClean(data)).replace(/</g, "\\u003c"),
      }}
    />
  );
}
