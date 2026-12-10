import { defineQuery } from "next-sanity";

export const contactQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{
    email,
    location,
    socialLinks[]{ _key, label, url }
  }`,
);
