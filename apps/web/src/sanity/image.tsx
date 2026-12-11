import { createImageUrlBuilder } from "@sanity/image-url";
import {
  Image,
  type ImageProps,
  isImageWithAsset,
  type SanityImageObject,
} from "next-sanity/image";

import { client } from "@/sanity/client";

export type SanityImageValue = SanityImageObject & Readonly<{ alt: string }>;

type SharingImage = Readonly<{
  url: string;
  width: number;
  height: number;
  alt: string;
}>;

export const SHARING_IMAGE_SIZE = { width: 1200, height: 630 } as const;

const imageUrls = createImageUrlBuilder(client);

export function SanityImage({
  image,
  ...props
}: Readonly<
  Omit<ImageProps, "src" | "alt" | "placeholder"> & { image: SanityImageValue }
>) {
  if (!isImageWithAsset(image)) {
    return null;
  }
  return (
    <Image
      {...props}
      src={image}
      alt={image.alt}
      placeholder={image.asset.metadata?.lqip ? "blur" : "empty"}
    />
  );
}

export function sharingImage(
  ...candidates: readonly (SanityImageValue | null | undefined)[]
): SharingImage | null {
  const image = candidates.find(
    (candidate): candidate is SanityImageValue =>
      !!candidate && isImageWithAsset(candidate),
  );
  if (!image) {
    return null;
  }
  const { width, height } = SHARING_IMAGE_SIZE;
  return {
    url: imageUrls
      .image(image)
      .width(width)
      .height(height)
      .fit("crop")
      .format("jpg")
      .url(),
    width,
    height,
    alt: image.alt,
  };
}
