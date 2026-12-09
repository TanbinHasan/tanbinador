import { achievementEntry } from "./documents/profile/objects/achievement-entry";
import { certificationEntry } from "./documents/profile/objects/certification-entry";
import { educationEntry } from "./documents/profile/objects/education-entry";
import { experienceEntry } from "./documents/profile/objects/experience-entry";
import { judgeProfile } from "./documents/profile/objects/judge-profile";
import { researchEntry } from "./documents/profile/objects/research-entry";
import { skillGroup } from "./documents/profile/objects/skill-group";
import { profile } from "./documents/profile/profile";
import { project } from "./documents/project/project";
import { siteSettings } from "./documents/site-settings";
import { imageWithAlt } from "./objects/image-with-alt";
import { link } from "./objects/link";
import { seo } from "./objects/seo";

export const schemaTypes = [
  profile,
  project,
  siteSettings,
  achievementEntry,
  certificationEntry,
  educationEntry,
  experienceEntry,
  imageWithAlt,
  judgeProfile,
  link,
  researchEntry,
  seo,
  skillGroup,
];
