// src/lib/site.js
// Single source of truth for the live domain and canonical URLs.
// The live site is served on the bare domain (no "www") WITHOUT a trailing slash
// (trailingSlash: false in pages/+config.js),
// e.g. https://skyupdigitalsolutions.com/service/web-development
// so every canonical must match that exact page URL without trailing slash,
// and must agree with the URLs in sitemap.xml.

export const SITE = "https://skyupdigitalsolutions.com";

/**
 * Build the self-referencing canonical URL for a page path.
 * The site serves pages without a trailing slash, so the canonical strips it —
 * except for the root "/" which stays as-is.
 *   "/"                          -> https://skyupdigitalsolutions.com/
 *   "/service/web-development"   -> https://skyupdigitalsolutions.com/service/web-development
 *   "/service/web-development/"  -> https://skyupdigitalsolutions.com/service/web-development
 *   "/about?x=1#team"            -> https://skyupdigitalsolutions.com/about
 */
export function canonicalUrl(pathname = "/") {
  let path = String(pathname || "/").split(/[?#]/)[0];
  if (!path.startsWith("/")) path = "/" + path;
  path = path.replace(/\/{2,}/g, "/");
  // Remove trailing slash (but keep "/" for root)
  if (path !== "/" && path.endsWith("/")) path = path.slice(0, -1);
  return `${SITE}${path}`;
}
