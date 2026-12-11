import { defineQuery } from "next-sanity";

// Relative: Sanity TypeGen (run from apps/studio) cannot resolve the @/ alias.
import {
  authorField,
  imageFields,
  postLinkFields,
  postsNewestFirst,
  richTextFields,
  seoFields,
} from "./fragments";

export const projectsQuery = defineQuery(
  `*[_type == "project" && defined(slug.current)] | order(orderRank){
    _id,
    title,
    "slug": slug.current,
    kind,
    summary,
    stack,
    coverImage{ ${imageFields} }
  }`,
);

export const projectSlugsQuery = defineQuery(
  `*[_type == "project" && defined(slug.current)].slug.current`,
);

export const projectQuery = defineQuery(
  `*[_type == "project" && slug.current == $slug][0]{
    title,
    kind,
    summary,
    coverImage{ ${imageFields} },
    role,
    collaborators,
    start,
    end,
    stack,
    links[]{ _key, label, url },
    responsibilities,
    problem,
    decision,
    tradeoff,
    outcome,
    media[]{
      _key,
      _type,
      _type == "imageWithAlt" => { ${imageFields} },
      _type == "video" => { url, title, transcript }
    },
    body[]{ ${richTextFields} },
    "notes": *[_type == "post" && references(^._id) && defined(slug.current)] | ${postsNewestFirst}{
      ${postLinkFields}
    },
    seo{ ${seoFields} },
    ${authorField}
  }`,
);
