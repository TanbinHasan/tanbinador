import { LinkIcon } from "@sanity/icons/Link";
import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";
import { achievementEntry } from "../objects/achievement-entry";
import { certificationEntry } from "../objects/certification-entry";
import { educationEntry } from "../objects/education-entry";
import { experienceEntry } from "../objects/experience-entry";
import { judgeProfile } from "../objects/judge-profile";
import { link } from "../objects/link";
import { researchEntry } from "../objects/research-entry";
import { skillGroup } from "../objects/skill-group";
import { HTTPS_ONLY } from "../shared/https-url";

const ROLE_MAX_LENGTH = 60;
const STATEMENT_MAX_LENGTH = 160;

const GROUP = {
  identity: "identity",
  experience: "experience",
  education: "education",
  skills: "skills",
  research: "research",
  certifications: "certifications",
  competitiveProgramming: "competitiveProgramming",
} as const;

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  icon: UserIcon,
  groups: [
    { name: GROUP.identity, title: "Identity", default: true },
    { name: GROUP.experience, title: "Experience" },
    { name: GROUP.education, title: "Education" },
    { name: GROUP.skills, title: "Skills" },
    { name: GROUP.research, title: "Research" },
    { name: GROUP.certifications, title: "Certifications" },
    { name: GROUP.competitiveProgramming, title: "Competitive Programming" },
  ],
  fields: [
    defineField({
      name: "name",
      type: "string",
      group: GROUP.identity,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      type: "string",
      group: GROUP.identity,
      description: "Headline, e.g. AI Engineer, Backend & Cloud.",
      validation: (rule) => rule.required().max(ROLE_MAX_LENGTH),
    }),
    defineField({
      name: "statement",
      type: "text",
      rows: 2,
      group: GROUP.identity,
      description: "One-line pitch on the first screen.",
      validation: (rule) => rule.required().max(STATEMENT_MAX_LENGTH),
    }),
    defineField({
      name: "bio",
      type: "array",
      group: GROUP.identity,
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [],
            annotations: [
              defineArrayMember({
                name: "link",
                title: "Link",
                type: "object",
                icon: LinkIcon,
                fields: [
                  defineField({
                    name: "href",
                    title: "URL",
                    type: "url",
                    validation: (rule) => rule.required().uri(HTTPS_ONLY),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
    defineField({
      name: "email",
      type: "string",
      group: GROUP.identity,
      description: "Shown publicly.",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "location",
      type: "string",
      group: GROUP.identity,
    }),
    defineField({
      name: "socialLinks",
      type: "array",
      group: GROUP.identity,
      of: [defineArrayMember({ type: link.name })],
    }),
    defineField({
      name: "resumeFile",
      title: "Resume (PDF)",
      type: "file",
      group: GROUP.identity,
      options: { accept: "application/pdf" },
    }),
    defineField({
      name: "experience",
      type: "array",
      group: GROUP.experience,
      of: [defineArrayMember({ type: experienceEntry.name })],
    }),
    defineField({
      name: "education",
      type: "array",
      group: GROUP.education,
      of: [defineArrayMember({ type: educationEntry.name })],
    }),
    defineField({
      name: "skillGroups",
      type: "array",
      group: GROUP.skills,
      of: [defineArrayMember({ type: skillGroup.name })],
    }),
    defineField({
      name: GROUP.research,
      type: "array",
      group: GROUP.research,
      of: [defineArrayMember({ type: researchEntry.name })],
    }),
    defineField({
      name: GROUP.certifications,
      type: "array",
      group: GROUP.certifications,
      of: [defineArrayMember({ type: certificationEntry.name })],
    }),
    defineField({
      name: "judgeProfiles",
      title: "Online judge profiles",
      type: "array",
      group: GROUP.competitiveProgramming,
      of: [defineArrayMember({ type: judgeProfile.name })],
    }),
    defineField({
      name: "practiceRepos",
      title: "Practice repositories",
      type: "array",
      group: GROUP.competitiveProgramming,
      of: [defineArrayMember({ type: link.name })],
    }),
    defineField({
      name: "achievements",
      type: "array",
      group: GROUP.competitiveProgramming,
      of: [defineArrayMember({ type: achievementEntry.name })],
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
  },
});
