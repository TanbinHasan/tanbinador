export const routes = {
  home: "/",
  projects: "/projects",
  project: (slug: string) => `/projects/${slug}`,
  blog: "/blog",
  post: (slug: string) => `/blog/${slug}`,
  olderPosts: (slug: string) => `/blog/before/${slug}`,
  resume: "/resume",
  contact: "/contact",
  sitemap: "/sitemap.xml",
  feed: "/feed.xml",
  api: "/api/",
  disableDraftMode: "/api/draft-mode/disable",
} as const;
