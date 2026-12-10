import { defineQuery } from "next-sanity";

// Relative: Sanity TypeGen (run from apps/studio) cannot resolve the @/ alias.
import { postLinkFields } from "./fragments";

export const postsQuery = defineQuery(
  `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
    ${postLinkFields},
    excerpt
  }`,
);

export const latestPostsQuery = defineQuery(
  `*[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...$limit]{
    ${postLinkFields}
  }`,
);

export const postSlugsQuery = defineQuery(
  `*[_type == "post" && defined(slug.current)].slug.current`,
);

export const postQuery = defineQuery(
  `*[_type == "post" && slug.current == $slug][0]{
    title,
    publishedAt,
    body[_type != "imageWithAlt"]
  }`,
);
