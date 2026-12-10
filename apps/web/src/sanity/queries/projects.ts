import { defineQuery } from "next-sanity";

export const projectsQuery = defineQuery(
  `*[_type == "project" && defined(slug.current)] | order(orderRank){
    _id,
    title,
    "slug": slug.current,
    kind,
    summary,
    stack
  }`,
);
