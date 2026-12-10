import {
  defineDocuments,
  defineLocations,
  type PresentationPluginOptions,
} from "sanity/presentation";
import { post } from "./schema-types/documents/post";
import { profile } from "./schema-types/documents/profile";
import { project } from "./schema-types/documents/project";

const PROFILE_PAGES = [
  { title: "Home", href: "/" },
  { title: "Resume", href: "/resume" },
  { title: "Contact", href: "/contact" },
];

const PROJECTS_PAGE = { title: "Projects", href: "/projects" };
const BLOG_PAGE = { title: "Blog", href: "/blog" };

const SLUG_LOCATION_FIELDS = { title: "title", slug: "slug.current" };

function slugLocations(
  path: (slug: string) => string,
  listPage: Readonly<{ title: string; href: string }>,
) {
  return defineLocations({
    select: SLUG_LOCATION_FIELDS,
    resolve: (doc) =>
      doc?.slug
        ? {
            locations: [
              { title: doc.title ?? doc.slug, href: path(doc.slug) },
              listPage,
            ],
          }
        : null,
  });
}

export const presentationResolve: PresentationPluginOptions["resolve"] = {
  mainDocuments: defineDocuments([
    {
      route: "/projects/:slug",
      filter: `_type == "${project.name}" && slug.current == $slug`,
    },
    {
      route: "/blog/:slug",
      filter: `_type == "${post.name}" && slug.current == $slug`,
    },
    {
      route: PROFILE_PAGES.map(({ href }) => href),
      filter: `_type == "${profile.name}" && _id == "${profile.name}"`,
    },
  ]),
  locations: {
    [profile.name]: defineLocations({ locations: PROFILE_PAGES }),
    [project.name]: slugLocations((slug) => `/projects/${slug}`, PROJECTS_PAGE),
    [post.name]: slugLocations((slug) => `/blog/${slug}`, BLOG_PAGE),
  },
};
