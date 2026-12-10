import { defineQuery } from "next-sanity";

export const profileNameQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{ name }`,
);

export const profileHeroQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{ name, role, statement }`,
);
