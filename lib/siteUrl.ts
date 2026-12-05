export const PRODUCTION_SITE_URL = "https://planesvenezuelabolivariana.vercel.app";
export const CREATOR_LINKTREE_URL = "https://linktr.ee/ejavierds";
export const GITHUB_REPO_URL = "https://github.com/ejavierds/planesvenezuelabolivariana";

/**
 * Resolves the canonical production URL for Open Graph, Twitter Cards, sitemap,
 * robots.txt, and JSON-LD metadata.
 */
export function getSiteUrl(): string {
  const custom = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (custom) {
    return custom.replace(/\/+$/, "");
  }

  return PRODUCTION_SITE_URL;
}
