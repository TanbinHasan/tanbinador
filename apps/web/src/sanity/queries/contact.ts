import { defineQuery } from "next-sanity";

// Relative: Sanity TypeGen (run from apps/studio) cannot resolve the @/ alias.
import { contactFields } from "./fragments";

export const contactQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{ ${contactFields} }`,
);
