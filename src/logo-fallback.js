// ESPN omits a crest for some teams (e.g. lower-tier amateur/club sides),
// returning an empty logo URL — and any crest URL can also 404. Both cases
// should fall back to a generic shield silhouette instead of broken/empty
// image space.

const SHIELD_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
  '<path d="M16 8 H48 V32 C48 46 40 54 32 58 C24 54 16 46 16 32 Z" ' +
  'fill="#9aa3af" stroke="#6b7280" stroke-width="2"/></svg>';

export const LOGO_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(SHIELD_SVG);

// ESPN has a second logo for dark backgrounds (rel "dark" in its `logos` list) at the
// same address with "500-dark" for "500". The sensors carry only the normal one (16 KB limit).
// Flags (countries) have none and need none; a missing one falls back to the normal logo.
const TWO_LOGOS = /^(https:\/\/a\.espncdn\.com\/i\/teamlogos\/(?:nfl|nba|nhl|mlb|soccer|rugby\/teams)\/500)(\/(?:scoreboard\/)?[a-z0-9]+\.png)$/i;

/** Resolve a team logo URL, substituting the fallback shield when empty. `dark`: for the dark skin. */
export function teamLogo(url, dark = false) {
  if (!url || !String(url).trim()) return LOGO_FALLBACK;
  return dark ? String(url).replace(TWO_LOGOS, '$1-dark$2') : url;
}

/**
 * Inline `onerror` attribute value: swaps a broken/404 crest URL for the
 * fallback shield at render time, in both lit-html and raw-HTML templates.
 */
export const LOGO_ONERROR = `this.onerror=null;this.src='${LOGO_FALLBACK}'`;

/** `onerror` to go with teamLogo(url, dark): the dark logo falls back to the normal one, then to `last`. */
export function logoOnError(url, dark = false, last = LOGO_ONERROR) {
  if (!dark || !TWO_LOGOS.test(url || '')) return last;
  return `this.onerror=function(){${last}};this.src='${url}'`;
}
