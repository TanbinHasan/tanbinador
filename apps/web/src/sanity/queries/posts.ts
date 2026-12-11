import { defineQuery } from "next-sanity";

// Relative: Sanity TypeGen (run from apps/studio) cannot resolve the @/ alias.
import {
  authorField,
  imageFields,
  postLinkFields,
  postListFields,
  postsNewestFirst,
  richTextFields,
  seoFields,
} from "./fragments";

export const postsQuery = defineQuery(
  `*[_type == "post" && defined(slug.current)] | ${postsNewestFirst}[0...$limit]{
    ${postListFields}
  }`,
);

export const olderPostsQuery = defineQuery(
  `*[_type == "post" && slug.current == $before][0]{
    "posts": *[_type == "post" && defined(slug.current) && (
      publishedAt < ^.publishedAt || (publishedAt == ^.publishedAt && _id < ^._id)
    )] | ${postsNewestFirst}[0...$limit]{
      ${postListFields}
    }
  }`,
);

export const latestPostsQuery = defineQuery(
  `*[_type == "post" && defined(slug.current)] | ${postsNewestFirst}[0...$limit]{
    ${postLinkFields}
  }`,
);

export const postSlugsQuery = defineQuery(
  `*[_type == "post" && defined(slug.current)] | ${postsNewestFirst}.slug.current`,
);

export const postQuery = defineQuery(
  `*[_type == "post" && slug.current == $slug][0]{
    title,
    excerpt,
    publishedAt,
    _updatedAt,
    coverImage{ ${imageFields} },
    body[]{ ${richTextFields} },
    seo{ ${seoFields} },
    ${authorField}
  }`,
);
