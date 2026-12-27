// What each sport needs: its ball, its clock, its words. Pure functions, tested in tests/sports.test.js.
// The NFL's own rules are in nfl.js. `t` is a card's own translate function: (key, vars) => text.

import { gameTime, hasScore, leagueLine, scoreWord } from './nfl.js';

export const sportOf = (stateObj) => String(stateObj?.attributes?.sport || '');

const BALLS = {
  soccer: '⚽', nfl: '🏈', rugby: '🏉', nba: '🏀', nhl: '🏒', mlb: '⚾', cricket: '🏏', tennis: '🎾', mma: '🥊',
};

/** An older sensor that names no sport is soccer. */
export const ballOf = (sport) => BALLS[sport] || '⚽';

/** Two halves, a clock that counts up, "full time". */
export const hasHalves = (sport) => !sport || sport === 'soccer' || sport === 'rugby';

export const isUsSport = (sport) => ['nfl', 'nba', 'nhl', 'mlb'].includes(sport);

const known = (v) => (v !== null && v !== undefined && v !== 'N/A' ? String(v).trim() : '');

// ---- Not played, or stopped ----

const STOPPED = [
  [/postpon/i, 'status.postponed'], [/cancel/i, 'status.canceled'], [/abandon/i, 'status.abandoned'],
  [/suspend/i, 'status.suspended'], [/delay/i, 'status.delayed'],
];

function stoppedKey(match) {
  const text = `${known(match.status)} ${known(match.status_detail)}`;
  const found = STOPPED.find(([word]) => word.test(text));
  return found ? found[1] : '';
}

/** A score worth showing. ESPN sends 0-0 for a game that has not started or was postponed. */
export function hasResult(match, sport) {
  if (match.state === 'in') return true;
  if (match.state !== 'post') return false;
  if (sport === 'nfl') return hasScore(match);
  return !['status.postponed', 'status.canceled'].includes(stoppedKey(match));
}

// ---- Where the game is ----

/** Soccer and rugby: whole minutes go on between two updates, but never past the end of a half. */
export function runningMinute(clock, period, sport, lastUpdated, now = Date.now()) {
  const minute = clock.match(/^(\d+)'$/);
  const seconds = Math.floor((now - new Date(lastUpdated).getTime()) / 1000);
  if (!minute || !(seconds >= 0 && seconds <= 300)) return clock;
  const start = Number(minute[1]);
  const half = sport === 'rugby' ? 40 : 45;
  const end = [half, 2 * half][Number(period) - 1] ?? start;
  return `${Math.max(start, Math.min(end, start + Math.floor(seconds / 60)))}'`;
}

/** "1st Half", "2nd Half", "Extra time". Empty for sports without halves. */
export function halfName(match, sport, t) {
  const period = parseInt(match.period, 10);
  if (!hasHalves(sport) || !(period > 0) || match.in_penalty_shootout) return '';
  if (/half\s*-?time/i.test(`${known(match.status)} ${known(match.status_detail)}`)) return '';
  if (period > 4) return '';
  return t(period === 1 ? 'status.first_half' : period === 2 ? 'status.second_half' : 'status.extra_time');
}

function halvesTime(match, sport, t, { long, lastUpdated }) {
  const detail = known(match.status_detail) || known(match.status);
  if (match.state === 'post') {
    if (match.decided_on_penalties || /\bpen(s|alt)/i.test(detail)) return t(long ? 'status.after_penalties' : 'status.pens');
    if (/\baet\b|extra time/i.test(detail)) return t(long ? 'status.after_extra_time' : 'status.aet');
    return t(long ? 'status.full_time' : 'status.ft');
  }
  if (/half\s*-?time|^ht$/i.test(detail)) return t('status.halftime');
  if (match.in_penalty_shootout) return t('event.penalties');
  const clock = known(match.clock);
  // ESPN's rugby clock stands at 1' until the first try, kick or card tells the time.
  if (!clock || (sport === 'rugby' && clock === "1'")) return halfName(match, sport, t) || t('status.live');
  return lastUpdated ? runningMinute(clock, match.period, sport, lastUpdated) : clock;
}

const overtimeName = (n) => (n > 1 ? `${n}OT` : 'OT');

function hockeyTime(match, t) {
  const text = known(match.status_detail) || known(match.status);
  const shootout = /\bSO\b|shootout/i.test(text);
  const written = text.match(/(\d?)\s*OT\b/i);
  const period = parseInt(match.period, 10) || Number((text.match(/([1-3])(?:st|nd|rd)\b/i) || [])[1]) || 0;
  const overtime = shootout ? 'SO' : written ? overtimeName(Number(written[1]) || 1)
    : /overtime/i.test(text) || period > 3 ? overtimeName(Math.max(1, period - 3)) : '';
  if (match.state === 'post') return t('nfl.final') + (overtime ? `/${overtime}` : '');
  if (shootout) return 'SO';
  if (!period && !overtime) return text || t('status.live');
  const name = overtime || t('nhl.period', { n: period });
  if (/^end|intermission/i.test(text)) return `${t('status.end')} ${name}`;
  return [name, known(match.clock)].filter(Boolean).join(' ');
}

function baseballTime(match, t) {
  const text = known(match.status_detail) || known(match.status);
  if (match.state === 'post') {
    const innings = text.match(/final\s*\/\s*(\d+)/i);
    return t('nfl.final') + (innings ? `/${innings[1]}` : '');
  }
  const inning = text.match(/^(top|mid|bot|end)\w*\s+(?:of\s+)?(?:the\s+)?(\d+)/i);
  if (!inning) return text || t('status.live');
  const part = inning[1].toLowerCase();
  const half = `${part === 'top' || part === 'mid' ? '▲' : '▼'}${inning[2]}`;
  return part === 'mid' || part === 'end' ? `${t('status.end')} ${half}` : half;
}

/**
 * Where the game is: "67'", "Halftime", "FT", "AET", "Q4 3:06", "P2 12:10", "▲5", "Final/OT", "Postponed".
 * Empty for a game that is still to come. Clocks of US sports count down and stop, so they are shown
 * as ESPN sent them. Options: `long` ("Full Time" instead of "FT"), `lastUpdated` of the sensor.
 */
export function matchTime(match, sport, t, options = {}) {
  const stopped = stoppedKey(match);
  if (stopped) return t(stopped);
  if (match.state !== 'in' && match.state !== 'post') return '';
  if (hasHalves(sport)) return halvesTime(match, sport, t, options);
  if (sport === 'nfl' || sport === 'nba') return gameTime(match, t);
  if (sport === 'nhl') return hockeyTime(match, t);
  if (sport === 'mlb') return baseballTime(match, t);
  if (match.state === 'post') return t('nfl.final');
  const clock = known(match.clock);
  return (clock && clock !== '0:00' ? clock : known(match.status_detail)) || t('status.live');
}

// ---- Names ----

const STAGES = {
  'group-stage': 'phase.group_stage', 'knockout-round-playoffs': 'round.knockout_playoffs',
  'round-of-32': 'round.r32', 'round-of-16': 'round.r16', quarterfinals: 'round.quarterfinals',
  semifinals: 'round.semifinals', final: 'round.final',
};

/** "FIFA World Cup · Final", "NBA", "NFL · Week 16". Never ESPN's own code for the season. */
export function competitionLine(match, sport, t) {
  if (sport === 'nfl') return leagueLine(match, t);
  const league = isUsSport(sport) ? sport.toUpperCase() : known(match.league_name);
  const stage = STAGES[known(match.season_info).toLowerCase()];
  return [league, stage ? t(stage) : ''].filter(Boolean).join(' · ');
}

/** What was just scored, from the points it gave. Three rugby points can be a penalty or a drop goal. */
export function scoreWordFor(sport, points, t) {
  if (sport === 'nfl') return scoreWord(points, t);
  if (sport === 'rugby') {
    const n = Number(points);
    if (n >= 5 && n <= 7) return t('event.try');
    return t(n === 2 ? 'event.conversion' : 'nfl.score');
  }
  if (sport === 'mlb') return t('event.run');
  return t(sport === 'nhl' || hasHalves(sport) ? 'event.goal' : 'nfl.score');
}

/** Rugby sends the last results ("WLWLL") where other sports have a record: that is no record. */
export const recordOf = (record) => (/^[WLDT]+$/i.test(known(record)) ? '' : known(record));

/** Only soccer and rugby write won-drawn-lost; "21-11-5" in the NHL is 11 lost and 5 in overtime. */
export const isWonDrawnLost = (record, sport) => hasHalves(sport) && /^\d+-\d+-\d+$/.test(record);

/** The last five results as W, D, L. Rugby writes a draw as T. */
export const formOf = (form) => known(form).toUpperCase().replace(/T/g, 'D').replace(/[^WDL]/g, '').slice(-5);

// ---- Goals, tries, cards ----

/**
 * What an event is: goal, own_goal, penalty (scored), penalty_missed, try, penalty_try, conversion,
 * penalty_goal, drop_goal, yellow, red, substitution; '' for anything else.
 */
export function eventKind(text) {
  const s = String(text || '').toLowerCase();
  if (s.includes('yellow card')) return 'yellow';
  if (s.includes('red card')) return 'red';
  if (s.includes('substitut')) return 'substitution';
  if (/miss|saved|disallow|no goal/.test(s)) return s.includes('penalty') ? 'penalty_missed' : '';
  if (s.includes('penalty try')) return 'penalty_try';
  if (/^try\b/.test(s)) return 'try';
  if (s.startsWith('conversion')) return 'conversion';
  if (s.startsWith('penalty goal')) return 'penalty_goal';
  if (s.startsWith('drop goal')) return 'drop_goal';
  if (s.includes('own goal')) return 'own_goal';
  if (/penalty.*scored/.test(s)) return 'penalty';
  return s.includes('goal') ? 'goal' : '';
}

const EXTRA_WORDS = [
  [/header/i, 'event.header'], [/volley/i, 'event.volley'], [/free.?kick/i, 'event.free_kick'],
  [/own goal/i, 'event.own_goal'], [/penalty try/i, 'event.penalty_try'], [/penalty.*scored/i, 'event.penalty'],
];

/** "Goal - Header - 28': Harry Kane" becomes "28' Harry Kane (header)". */
export function eventLine(raw, t) {
  const parts = String(raw || '').match(/^(.*) - (\S+): (.*)$/);
  if (!parts) return String(raw || '').replace(/\bN\/A\b/g, t('generic.unknown'));
  const extra = EXTRA_WORDS.find(([word]) => word.test(parts[1]));
  const name = parts[3] === 'N/A' ? (extra ? '' : t('generic.unknown')) : parts[3];
  return [parts[2] === 'N/A' ? '' : parts[2], name, extra ? `(${t(extra[1]).toLowerCase()})` : '']
    .filter(Boolean).join(' ');
}

/** "Goal - Header" of "Goal - Header - 28': Harry Kane": a player's name must never count as a kind of event. */
export const eventTypeOf = (raw) => (String(raw || '').match(/^(.*) - \S+: /) || [])[1] || String(raw || '');

const GROUPS = {
  goal: 'goals', own_goal: 'goals', penalty: 'goals', yellow: 'yellowCards', red: 'redCards',
  try: 'tries', penalty_try: 'tries', conversion: 'conversions', penalty_goal: 'penaltyGoals', drop_goal: 'dropGoals',
};

/** The sensor's list of events, sorted into the blocks of the popups. */
export function eventGroups(details, t) {
  const out = {
    goals: [], yellowCards: [], redCards: [], tries: [], conversions: [], penaltyGoals: [], dropGoals: [],
  };
  for (const raw of details || []) {
    const group = GROUPS[eventKind(eventTypeOf(raw))];
    if (group) out[group].push(eventLine(raw, t));
  }
  return out;
}

/** The name of a kind of event, for `t`. */
export const eventLabelKey = (kind) => `event.${{ yellow: 'yellow_card', red: 'red_card' }[kind] || kind}`;

/** Symbol of an event in a timeline: the sport's own ball for a score, ✕ for a missed penalty. */
export function eventIcon(event, sport) {
  const kind = eventKind(event.type_text) || eventKind(event.type);
  if (kind === 'yellow') return '🟨';
  if (kind === 'red') return '🟥';
  if (kind === 'substitution') return '🔄';
  if (kind === 'penalty_missed') return '✕';
  return kind || event.scoring_play ? ballOf(sport) : '';
}
