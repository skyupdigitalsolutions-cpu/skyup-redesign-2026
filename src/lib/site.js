// src/lib/site.js
// Single source of truth for the live domain and canonical URLs.
// The live site is served on the bare domain (no "www") WITH a trailing slash
// (trailingSlash: true in pages/+config.js; the host 308-redirects /about -> /about/),
// e.g. https://skyupdigitalsolutions.com/service/web-development/
// so every canonical must match that exact page URL, trailing slash included,
// and must agree with the URLs in sitemap.xml.

export const SITE = "https://skyupdigitalsolutions.com";

/**
 * Build the self-referencing canonical URL for a page path.
 * The site serves every page with a trailing slash, so the canonical keeps it —
 * otherwise the canonical would point at a URL the host immediately redirects,
 * which search engines read as a duplicate-URL signal.
 *   "/"                          -> https://skyupdigitalsolutions.com/
 *   "/service/web-development"   -> https://skyupdigitalsolutions.com/service/web-development/
 *   "/about?x=1#team"            -> https://skyupdigitalsolutions.com/about/
 */
export function canonicalUrl(pathname = "/") {
  let path = String(pathname || "/").split(/[?#]/)[0];
  if (!path.startsWith("/")) path = "/" + path;
  path = path.replace(/\/{2,}/g, "/");
  if (!path.endsWith("/")) path += "/";
  return `${SITE}${path}`;
}
