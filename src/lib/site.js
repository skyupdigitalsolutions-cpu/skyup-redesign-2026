// src/lib/site.js
// Single source of truth for the live domain and canonical URLs.
// The live site is served on the bare domain (no "www"), without trailing slashes,
// e.g. https://skyupdigitalsolutions.com/service/web-development
// so every canonical must match that exact page URL.

export const SITE = "https://skyupdigitalsolutions.com";

/**
 * Build the self-referencing canonical URL for a page path.
 *   "/"                          -> https://skyupdigitalsolutions.com/
 *   "/service/web-development/"  -> https://skyupdigitalsolutions.com/service/web-development
 *   "/about?x=1#team"            -> https://skyupdigitalsolutions.com/about
 */
export function canonicalUrl(pathname = "/") {
  let path = String(pathname || "/").split(/[?#]/)[0];
  if (!path.startsWith("/")) path = "/" + path;
  path = path.replace(/\/{2,}/g, "/");
  if (path !== "/") path = path.replace(/\/+$/, "");
  return path === "/" ? `${SITE}/` : `${SITE}${path}`;
}
