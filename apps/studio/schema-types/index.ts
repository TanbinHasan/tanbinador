import { post } from "./documents/post";
import { profile } from "./documents/profile";
import { project } from "./documents/project";
import { siteSettings } from "./documents/site-settings";
import { achievementEntry } from "./objects/achievement-entry";
import { bulletList } from "./objects/bullet-list";
import { callout } from "./objects/callout";
import { certificationEntry } from "./objects/certification-entry";
import { educationEntry } from "./objects/education-entry";
import { experienceEntry } from "./objects/experience-entry";
import { imageWithAlt } from "./objects/image-with-alt";
import { judgeProfile } from "./objects/judge-profile";
import { link } from "./objects/link";
import { researchEntry } from "./objects/research-entry";
import { richText } from "./objects/rich-text";
import { seo } from "./objects/seo";
import { skillGroup } from "./objects/skill-group";
import { tagList } from "./objects/tag-list";
import { video } from "./objects/video";

export const schemaTypes = [
  post,
  profile,
  project,
  siteSettings,
  achievementEntry,
  bulletList,
  callout,
  certificationEntry,
  educationEntry,
  experienceEntry,
  imageWithAlt,
  judgeProfile,
  link,
  researchEntry,
  richText,
  seo,
  skillGroup,
  tagList,
  video,
];
