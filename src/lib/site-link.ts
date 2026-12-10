/**
 * Puts an internal page link in its canonical form: with a trailing slash,
 * matching the canonical tags (Layout.astro) and the sitemap. Linking to
 * /contact while the canonical is /contact/ makes Google crawl both and
 * report the first as "Alternative page with proper canonical tag".
 *
 * Returned unchanged: external and mailto:/tel: links, anchors (#part),
 * the "email"/"whatsapp" CTA keywords, files (/files/a.pdf), the home page,
 * and server routes (/api, /keystatic, /_astro).
 */
export function canonicalHref(href: string): string {
  const match = /^(\/(?!\/)[^?#]*)(.*)$/.exec(href.trim());
  if (!match) return href;
  const [, path, rest] = match;
  if (
    path.endsWith("/") ||
    /\.[a-z\d]+$/i.test(path) ||
    /^\/(?:api|keystatic)(?:\/|$)|^\/_/.test(path)
  ) {
    return href;
  }
  return `${path}/${rest}`;
}
