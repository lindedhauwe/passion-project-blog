/**
 * Zet het base-pad voor een interne link (nodig op GitHub Pages, waar de site
 * onder /<repo-naam>/ staat). Lokaal is het base-pad gewoon "/".
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string) =>
  path.startsWith('/') && !path.startsWith('//') ? `${BASE}${path}` : path;

/** Pad zonder base, om de actieve pagina te bepalen. */
export const stripBase = (path: string) =>
  BASE && path.startsWith(BASE) ? path.slice(BASE.length) || '/' : path;
