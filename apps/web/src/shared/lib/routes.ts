export const routes = {
  home: "/",
  projects: "/projects",
  project: (slug: string) => `/projects/${slug}`,
  blog: "/blog",
  resume: "/resume",
  contact: "/contact",
} as const;
