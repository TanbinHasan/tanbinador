import { ImageResponse } from "next/og";

import { assertPublished } from "@/sanity/assert-published";
import { SHARING_IMAGE_SIZE, sharingImage } from "@/sanity/image";
import { sanityFetch } from "@/sanity/live";
import { siteMetadataQuery } from "@/sanity/queries/site";
import { profileTitle } from "@/shared/lib/metadata";

export async function generateImageMetadata() {
  const {
    data: { profile, seo },
  } = await sanityFetch({
    query: siteMetadataQuery,
    perspective: "published",
    stega: false,
  });
  assertPublished(profile, "profile");
  return [
    {
      id: "default",
      alt: sharingImage(seo?.image)?.alt ?? profileTitle(profile),
      size: SHARING_IMAGE_SIZE,
      contentType: "image/png",
    },
  ];
}

export default async function OpenGraphImage() {
  const {
    data: { profile, seo },
  } = await sanityFetch({
    query: siteMetadataQuery,
    perspective: "published",
    stega: false,
  });
  assertPublished(profile, "profile");
  const image = sharingImage(seo?.image);
  return new ImageResponse(
    image ? (
      <img src={image.url} alt={image.alt} {...SHARING_IMAGE_SIZE} />
    ) : (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: 80,
          background: "black",
          color: "white",
        }}
      >
        <div style={{ fontSize: 72 }}>{profile.name}</div>
        <div style={{ fontSize: 40 }}>{profile.role}</div>
      </div>
    ),
    SHARING_IMAGE_SIZE,
  );
}
