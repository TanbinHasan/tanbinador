import { defineQuery } from "next-sanity";

// Relative: Sanity TypeGen (run from apps/studio) cannot resolve the @/ alias.
import { seoFields } from "./fragments";

export const siteMetadataQuery = defineQuery(`{
  "profile": *[_type == "profile" && _id == "profile"][0]{ name, role, statement },
  "seo": *[_type == "siteSettings" && _id == "siteSettings"][0].seo{ ${seoFields} }
}`);
