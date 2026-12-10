import {
  Image,
  type ImageProps,
  isImageWithAsset,
  type SanityImageObject,
} from "next-sanity/image";

export type SanityImageValue = SanityImageObject & Readonly<{ alt: string }>;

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
