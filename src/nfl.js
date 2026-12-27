// What the NFL needs differently from soccer. Pure functions, tested in tests/nfl.test.js.
// `t` is a card's own translate function: (key, vars) => text.

import { LOGO_FALLBACK, logoOnError, teamLogo } from './logo-fallback.js';

export const isNfl = (stateObj) => stateObj?.attributes?.sport === 'nfl';

const known = (v) => (v && v !== 'N/A' ? String(v) : '');

/** 1-4 = quarter, 5 = overtime, 6 = second overtime. A bracket game has no `period`, only ESPN's text. */
function periodOf(match, text) {
  const n = parseInt(match.period, 10);
  if (n > 0) return n;
  const overtime = text.match(/(\d?)(?:st|nd|rd|th)?\s*(?:OT\b|overtime)/i);
  if (overtime) return 4 + (Number(overtime[1]) || 1);
  const quarter = text.match(/([1-4])(?:st|nd|rd|th)\b/i);
  return quarter ? Number(quarter[1]) : 0;
}

const overtimeName = (period) => (period > 5 ? `${period - 4}OT` : 'OT');

/** A real result, or a game in progress. False for scheduled, postponed and cancelled games. */
export function hasScore(match) {
  if (match.state === 'in') return true;
  return match.state === 'post'
    && /^final/i.test(known(match.status_detail) || known(match.status));
}

/**
 * Where the game is: "Q3 2:20", "Halftime", "OT 8:14", "Final", "Final/OT", "Postponed".
 * Empty for a scheduled game. The NFL clock counts down and stops, so it is shown as ESPN sent it.
 */
export function gameTime(match, t) {
  const detail = known(match.status_detail);
  const status = known(match.status);
  const text = detail || status;
  if (match.state === 'post') {
    if (!hasScore(match)) return status || detail;
    const period = periodOf(match, text);
    return t('nfl.final') + (period > 4 ? `/${overtimeName(period)}` : '');
  }
  if (match.state !== 'in') return '';
  if (/half/i.test(text)) return t('status.halftime');
  if (/delay|suspend/i.test(`${status} ${detail}`)) return status || detail;
  const period = periodOf(match, text);
  if (!period) return text || t('status.live');
  const name = period > 4 ? overtimeName(period) : t('nfl.quarter', { n: period });
  if (/^end/i.test(text)) return `${t('status.end')} ${name}`;
  return [name, known(match.clock)].filter(Boolean).join(' ');
}

/** "Week 16", "Preseason week 2", "AFC Wild Card Playoffs"; empty when ESPN gives no week. */
export function weekLabel(match, t) {
  if (match.round) return match.round;
  if (match.season_type === 3) return t('phase.playoffs');
  if (!match.week) return '';
  return t(match.season_type === 1 ? 'nfl.preseason_week' : 'nfl.week', { n: match.week });
}

/** "NFL · Week 16" */
export const leagueLine = (match, t) => ['NFL', weekLabel(match, t)].filter(Boolean).join(' · ');

/** A game without a kick-off time yet has only a date. */
export const timeIsOpen = (match) => match.state === 'pre' && !String(match.date || '').includes(':');

/** What the points on the board stand for. Two points can be a safety or a conversion: "Score". */
export function scoreWord(points, t) {
  const n = Number(points);
  if (n >= 6 && n <= 8) return t('nfl.touchdown');
  if (n === 3) return t('nfl.field_goal');
  if (n === 1) return t('nfl.extra_point');
  return t('nfl.score');
}

/** ESPN's page of a team, from its logo address. Scoreboard logos have one more folder in it. */
export function teamPage(logoUrl) {
  const m = String(logoUrl || '').match(/\/i\/teamlogos\/(\w+)\/\d+\/(?:scoreboard\/)?([^./?]+)\.png/);
  if (!m) return '';
  return `https://www.espn.com/${m[1]}/team/_/${/^\d+$/.test(m[2]) ? 'id' : 'name'}/${m[2]}`;
}

// ---- Players: the sensor stores only ESPN's number of the player and the team's letters ----

const onlyLetters = (abbrev) => String(abbrev || '').toLowerCase().replace(/[^a-z]/g, '');

export const teamLogoOf = (abbrev) => (onlyLetters(abbrev)
  ? `https://a.espncdn.com/i/teamlogos/nfl/500/${onlyLetters(abbrev)}.png` : LOGO_FALLBACK);

export const photoOf = (player, dark) => (/^\d+$/.test(player.id || '')
  ? `https://a.espncdn.com/i/headshots/nfl/players/full/${player.id}.png` : teamLogo(teamLogoOf(player.abbrev), dark));

/** Inline `onerror`: no photo shows the team's logo (dark, then normal), no logo shows the shield. */
export const photoOnError = (player, dark) => {
  const logo = teamLogoOf(player.abbrev);
  return `this.onerror=function(){${logoOnError(logo, dark)}};`
    + `this.classList.add('is-logo');this.src='${teamLogo(logo, dark)}'`;
};

/** Equal numbers share a place: 32, 32, 31 is 1, 1, 3. */
export const withPlaces = (players) => players.map((p) => ({
  ...p, place: 1 + players.filter((other) => other.value > p.value).length,
}));
