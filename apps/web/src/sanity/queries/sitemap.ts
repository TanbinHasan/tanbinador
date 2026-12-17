import { defineQuery } from "next-sanity";

// Relative: Sanity TypeGen (run from apps/studio) cannot resolve the @/ alias.
import { postsNewestFirst } from "./fragments";

export const sitemapQuery = defineQuery(`{
  "projects": *[_type == "project" && defined(slug.current)] | order(orderRank){
    "slug": slug.current,
    _updatedAt
  },
  "posts": *[_type == "post" && defined(slug.current)] | ${postsNewestFirst}{
    "slug": slug.current,
    _updatedAt
  }
}`);
