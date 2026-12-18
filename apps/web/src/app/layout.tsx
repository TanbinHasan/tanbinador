import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import "./globals.css";

import { DraftModeTools } from "@/features/draft-mode/draft-mode-tools";
import { assertPublished } from "@/sanity/assert-published";
import { metadataOptions, previewOptions, sanityFetch } from "@/sanity/live";
import { navigationQuery } from "@/sanity/queries/navigation";
import { profileNameQuery } from "@/sanity/queries/profile";
import { siteMetadataQuery } from "@/sanity/queries/site";
import { SiteFooter } from "@/shared/components/layout/site-footer";
import { SiteHeader } from "@/shared/components/layout/header/site-header";
import { SmokeBackground } from "@/shared/components/background/smoke-background";
import { buildSiteMetadata } from "@/shared/lib/metadata";
import { visibleNavItems } from "@/shared/lib/navigation";
import { ROOT_HTML_CLASS_NAME } from "@/shared/lib/root-html";

export async function generateMetadata(): Promise<Metadata> {
  const {
    data: { profile, seo },
  } = await sanityFetch({
    query: siteMetadataQuery,
    ...(await metadataOptions()),
  });
  assertPublished(profile, "profile");
  return buildSiteMetadata({ ...profile, seo });
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const preview = await previewOptions();
  const [{ data: profile }, { data: sections }] = await Promise.all([
    sanityFetch({
      query: profileNameQuery,
      ...preview,
    }),
    sanityFetch({
      query: navigationQuery,
      ...preview,
    }),
  ]);
  assertPublished(profile, "profile");
  return (
    <html lang="en" className={ROOT_HTML_CLASS_NAME}>
      <body className="flex min-h-svh flex-col">
        <SiteHeader name={profile.name} navItems={visibleNavItems(sections)} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter name={profile.name} />
        <SmokeBackground />
        <DraftModeTools />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
