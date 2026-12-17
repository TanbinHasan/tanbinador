import { defineQuery } from "next-sanity";

// Relative: Sanity TypeGen (run from apps/studio) cannot resolve the @/ alias.
import { contactFields } from "./fragments";

export const profileNameQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{ name }`,
);

export const personQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{
    name,
    role,
    statement,
    email,
    "sameAs": socialLinks[].url,
    _updatedAt
  }`,
);

export const resumeQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{
    experience[]{ _key, role, organization, location, start, end, highlights },
    education[]{ _key, institution, degree, start, end, grade },
    research[]{ _key, title, kind, institution, start, end, summary, proofUrl },
    skillGroups[]{ _key, label, skills },
    certifications[]{ _key, title, issuer, date, credentialUrl },
    judgeProfiles[]{ _key, platform, handle, maxRating, title, url },
    achievements[]{ _key, title, event, date, proofUrl },
    practiceRepos[]{ _key, label, url },
    "resumePdf": resumeFile.asset->{ url, size }
  }`,
);

export const homeProfileQuery = defineQuery(
  `*[_type == "profile" && _id == "profile"][0]{
    name,
    role,
    statement,
    experience[]{ _key, role, organization, start, end },
    ${contactFields}
  }`,
);
