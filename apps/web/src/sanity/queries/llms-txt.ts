import { defineQuery } from "next-sanity";

// Relative: Sanity TypeGen (run from apps/studio) cannot resolve the @/ alias.
import { postsNewestFirst } from "./fragments";

export const llmsTxtQuery = defineQuery(`{
  "projects": *[_type == "project" && defined(slug.current)] | order(orderRank){
    title,
    "slug": slug.current,
    summary
  },
  "posts": *[_type == "post" && defined(slug.current)] | ${postsNewestFirst}{
    title,
    "slug": slug.current,
    excerpt
  }
}`);
