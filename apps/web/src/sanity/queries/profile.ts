import { defineQuery } from "next-sanity";

export const profileNameQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{ name }`,
);

export const resumeQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{
    experience[]{ _key, role, organization, location, start, end, highlights },
    education[]{ _key, institution, degree, start, end, grade }
  }`,
);

export const profileHeroQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{ name, role, statement }`,
);
