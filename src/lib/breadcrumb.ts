// Helpers for building schema.org BreadcrumbList JSON-LD nodes.
import { SITE_URL } from "@/lib/siteConfig";

export type Crumb = { name: string; path: string };

export const breadcrumbList = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: `${SITE_URL}${c.path.startsWith("/") ? c.path : `/${c.path}`}`,
  })),
});

/** Wraps page-level JSON-LD with a BreadcrumbList under @graph. */
export const withBreadcrumbs = (
  primary: Record<string, unknown>,
  crumbs: Crumb[],
) => ({
  "@context": "https://schema.org",
  "@graph": [
    Object.fromEntries(Object.entries(primary).filter(([k]) => k !== "@context")),
    breadcrumbList(crumbs),
  ],
});
