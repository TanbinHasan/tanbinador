import { defineQuery } from "next-sanity";

export const navigationQuery = defineQuery(`{
  "projects": defined(*[_type == "project"][0]._id),
  "blog": defined(*[_type == "post"][0]._id),
  "resume": defined(*[_type == "profile" && _id == "profile" && (
    defined(resumeFile.asset) ||
    defined(experience[0]) ||
    defined(education[0]) ||
    defined(skillGroups[0]) ||
    defined(research[0]) ||
    defined(certifications[0]) ||
    defined(judgeProfiles[0]) ||
    defined(practiceRepos[0]) ||
    defined(achievements[0])
  )][0]._id)
}`);
