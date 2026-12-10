import { SanityImage, type SanityImageValue } from "@/sanity/image";
import { PROSE_IMAGE_SIZES } from "@/shared/lib/image-sizes";

export function ImageBlock({ image }: Readonly<{ image: SanityImageValue }>) {
  return (
    <SanityImage
      image={image}
      sizes={PROSE_IMAGE_SIZES}
      className="h-auto max-w-full rounded-lg border"
    />
  );
}
