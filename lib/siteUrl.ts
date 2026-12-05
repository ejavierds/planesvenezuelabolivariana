export const GITHUB_REPO_URL = "https://github.com/ejavierds/planesvenezuelabolivariana";

/**
 * Resolves the canonical site URL across local development, GitHub Actions,
 * Vercel Preview deployments (VERCEL_URL), and Vercel Production (VERCEL_PROJECT_PRODUCTION_URL).
 */
export function getSiteUrl(): string {
  const custom = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (custom) {
    return custom.replace(/\/+$/, "");
  }

  const prodHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prodHost) {
    return `https://${prodHost.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const previewHost = process.env.VERCEL_URL?.trim();
  if (previewHost) {
    return `https://${previewHost.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "https://planesvenezuelabolivariana.vercel.app";
}
