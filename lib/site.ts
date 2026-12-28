/**
 * The site's public address, used in link previews and the sitemap. Vercel
 * provides its production domain; set SITE_URL to use a different one.
 */
export function getSiteUrl(): string {
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url =
    process.env.SITE_URL ||
    (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");
  return new URL(url).origin;
}
