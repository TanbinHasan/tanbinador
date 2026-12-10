import { cn } from "cn";

import { SanityImage, type SanityImageValue } from "@/sanity/image";
import { PROSE_IMAGE_SIZES } from "@/shared/lib/image-sizes";

const COVER_WIDTH = 1280;
const COVER_HEIGHT = 720;

export function CoverImage({
  image,
  preload = false,
  className,
}: Readonly<{
  image: SanityImageValue;
  preload?: boolean;
  className?: string;
}>) {
  return (
    <SanityImage
      image={image}
      width={COVER_WIDTH}
      height={COVER_HEIGHT}
      sizes={PROSE_IMAGE_SIZES}
      preload={preload}
      className={cn("h-auto w-full rounded-lg border", className)}
    />
  );
}
