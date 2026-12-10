import { defineQuery } from "next-sanity";

export const postsQuery = defineQuery(
  `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt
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
