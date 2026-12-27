// Run with `bun test`. One test for each mistake the cards made with a sport other than the NFL.
// Real ESPN answers of 26/27 Dec 2026, as the sensors store them, cut down. Where ESPN had no such
// game that night (rugby in play, a postponed game, overtime) the test says so.
import { beforeAll, beforeEach, describe, expect, test } from 'bun:test';
import { t as translate } from '../src/i18n.js';
import {
  ballOf, competitionLine, eventGroups, eventIcon, eventKind, eventLine, formOf, halfName, hasResult, isWonDrawnLost,
  matchTime, recordOf, runningMinute, scoreWordFor,
} from '../src/sports.js';

const t = (key, vars) => translate(key, 'en', vars);

const villa = {
  event_id: '401878737', state: 'post', status: 'Full Time', status_detail: 'FT', clock: "90'+4'", period: 2,
  season_info: 'regular-season', league_name: 'English Premier League', date: '26/12/2026 13:30', date_iso: '2026-12-26T12:30Z',
  home_team: 'Aston Villa', away_team: 'Leeds United', home_score: '2', away_score: '0', home_record: '7-7-3', away_record: '7-6-4',
  match_details: ["Goal - 16': Nicolas Jackson", "Yellow Card - 23': Melvin Bard", "Own Goal - 28': Ilia Gruev"],
};
const worldCupFinal = {
  ...villa, league_name: 'FIFA World Cup', season_info: 'final', status_detail: 'AET', clock: "120'", period: 4,
  home_team: 'Spain', away_team: 'Argentina', home_score: '1', away_score: '0', match_details: [],
};
const bristol = {
  event_id: '1', state: 'post', status: 'FT', status_detail: 'FT', clock: "1'", period: 2, season_info: '202526-gallagher-premiership',
  league_name: 'Gallagher Prem', date: '26/12/2026 16:05', date_iso: '2026-12-26T15:05Z',
  home_team: 'Bristol Rugby', away_team: 'Newcastle Falcons', home_score: '36', away_score: '14', home_record: 'WLWLL', away_record: '',
  match_details: ["try - 5': Steven Luatua", "conversion - 5': James Williams", "yellow card - 6': Pouri Rakete-Stones"],
  key_events: [
    { type: 'try', type_text: 'try', short_text: '', clock: "5'", team: 'Bristol Rugby', athletes: ['Steven Luatua'], scoring_play: true },
    { type: 'conversion', type_text: 'conversion', short_text: '', clock: "5'", team: 'Bristol Rugby', athletes: ['James Williams'], scoring_play: true },
    { type: 'yellow card', type_text: 'yellow card', short_text: '', clock: "6'", team: 'Newcastle Falcons', athletes: ['Pouri Rakete-Stones'], scoring_play: false },
  ],
};
const pau = {
  ...bristol, state: 'pre', status: 'Scheduled', status_detail: 'Sun, December 27th at 8:00 AM EST', clock: "0'", period: 0,
  league_name: 'French Top 14', date: '27/12/2026 14:00', date_iso: '2026-12-27T13:00Z', home_team: 'Pau', away_team: 'Clermont Auvergne',
  home_score: '0', away_score: '0', match_details: [], key_events: [],
};
const jazz = {
  event_id: '2', state: 'in', status: 'In Progress', status_detail: '3:06 - 4th Quarter', clock: '3:06', period: 4, season_info: 'regular-season',
  league_name: 'National Basketball Association', date: '26/12/2026 23:00', home_team: 'Utah Jazz', away_team: 'Indiana Pacers',
  home_score: '103', away_score: '108', home_record: '8-23', away_record: '13-17',
};
const panthers = {
  ...jazz, status_detail: '12:10 - 2nd Period', clock: '12:10', period: 2, league_name: 'National Hockey League',
  home_team: 'Florida Panthers', away_team: 'Tampa Bay Lightning', home_score: '2', away_score: '0', home_record: '21-11-5', away_record: '20-12-5',
};
const reds = {
  ...pau, status_detail: 'Scheduled', league_name: 'Major League Baseball', date: '19/02/2027', date_iso: '2027-02-19T05:00Z',
  home_team: 'Cincinnati Reds', away_team: 'Cleveland Guardians',
};
// Shape only: nothing was postponed that night.
const postponed = { ...villa, status: 'Postponed', status_detail: 'Postponed', clock: "0'", period: 0, home_score: '0', away_score: '0' };

describe('where the game is', () => {
  test('soccer: full time, after extra time, penalties', () => {
    expect(matchTime(villa, 'soccer', t)).toBe('FT');
    expect(matchTime(worldCupFinal, 'soccer', t)).toBe('AET');
    expect(matchTime(worldCupFinal, 'soccer', t, { long: true })).toBe('After extra time');
    expect(matchTime({ ...worldCupFinal, decided_on_penalties: true }, 'soccer', t)).toBe('Pens');
  });
  test('soccer minutes go up, never past the half; added time stays', () => {
    const now = Date.parse('2026-12-26T13:00:00Z');
    const ago = (s) => new Date(now - s * 1000).toISOString();
    expect(runningMinute("67'", 2, 'soccer', ago(130), now)).toBe("69'");
    expect(runningMinute("44'", 1, 'soccer', ago(290), now)).toBe("45'");
    expect(runningMinute("39'", 1, 'rugby', ago(290), now)).toBe("40'");
    expect(runningMinute("90'+4'", 2, 'soccer', ago(130), now)).toBe("90'+4'");
  });
  test('NBA and NHL clocks count down: shown as ESPN sent them', () => {
    const lastUpdated = new Date(Date.now() - 60000).toISOString();
    expect(matchTime(jazz, 'nba', t, { lastUpdated })).toBe('Q4 3:06');
    expect(matchTime({ ...jazz, status_detail: 'Halftime', period: 2 }, 'nba', t)).toBe('Halftime');
    expect(matchTime(panthers, 'nhl', t, { lastUpdated })).toBe('P2 12:10');
  });
  test('hockey and baseball endings (ESPN\'s words from memory, no such game that night)', () => {
    const post = (status_detail) => ({ ...panthers, state: 'post', status: 'Final', status_detail, period: 3 });
    expect(['Final', 'Final/OT', 'Final/SO'].map(d => matchTime(post(d), 'nhl', t))).toEqual(['Final', 'Final/OT', 'Final/SO']);
    expect(matchTime(post('Final/10'), 'mlb', t)).toBe('Final/10');
    expect(matchTime({ ...jazz, status_detail: 'Top 5th', period: 5 }, 'mlb', t)).toBe('▲5');
  });
  test('rugby in play without an event yet: the half, not "1\'"', () => {
    const live = { ...bristol, state: 'in', status: 'In Progress', status_detail: '', period: 1 };
    expect(matchTime(live, 'rugby', t)).toBe('1st Half');
    expect(matchTime({ ...live, clock: "34'" }, 'rugby', t)).toBe("34'");
    expect(halfName({ ...live, period: 2 }, 'rugby', t)).toBe('2nd Half');
    expect(halfName(jazz, 'nba', t)).toBe('');
  });
  test('postponed is no 0-0 full time', () => {
    for (const sport of ['soccer', 'rugby', 'nba', 'nhl', 'mlb']) {
      expect(matchTime(postponed, sport, t)).toBe('Postponed');
      expect(hasResult(postponed, sport)).toBe(false);
    }
    expect(hasResult(pau, 'rugby')).toBe(false);
    expect(hasResult(bristol, 'rugby')).toBe(true);
  });
});

describe('words of the sport', () => {
  test('league line: no code of ESPN, short names in the US', () => {
    expect(competitionLine(bristol, 'rugby', t)).toBe('Gallagher Prem');
    expect(competitionLine(worldCupFinal, 'soccer', t)).toBe('FIFA World Cup · Final');
    expect(competitionLine(jazz, 'nba', t)).toBe('NBA');
  });
  test('a try is no goal', () => {
    expect([5, 7, 2, 3].map(n => scoreWordFor('rugby', n, t))).toEqual(['Try', 'Try', 'Conversion', 'Score']);
    expect(['soccer', 'nhl', 'nba', 'mlb', ''].map(s => scoreWordFor(s, 1, t))).toEqual(['Goal', 'Goal', 'Score', 'Run', 'Goal']);
    expect(['rugby', 'nba', 'nhl', 'mlb', 'soccer', ''].map(ballOf)).toEqual(['🏉', '🏀', '🏒', '⚾', '⚽', '⚽']);
  });
  test('events: kinds, groups and lines', () => {
    expect(['Goal - Volley', 'Own Goal', 'Penalty - Scored', 'Penalty - Missed', 'try', 'penalty goal', 'penalty try', 'substitute on'].map(eventKind))
      .toEqual(['goal', 'own_goal', 'penalty', 'penalty_missed', 'try', 'penalty_goal', 'penalty_try', 'substitution']);
    expect(eventIcon({ type_text: 'Penalty - Missed' }, 'soccer')).toBe('✕');
    expect(eventIcon({ type_text: 'try' }, 'rugby')).toBe('🏉');
    expect(eventLine("Goal - Header - 45'+1': Alexis Mac Allister", t)).toBe("45'+1' Alexis Mac Allister (header)");
    expect(eventGroups(villa.match_details, t)).toMatchObject({
      goals: ["16' Nicolas Jackson", "28' Ilia Gruev (own goal)"], yellowCards: ["23' Melvin Bard"] });
    expect(eventGroups(bristol.match_details, t)).toMatchObject({
      goals: [], tries: ["5' Steven Luatua"], conversions: ["5' James Williams"], yellowCards: ["6' Pouri Rakete-Stones"] });
    expect(eventGroups(["Yellow Card - 9': Red Cardinal"], t).redCards).toEqual([]);
  });
  test('rugby form is no record, and T is a draw; hockey has no draws', () => {
    expect(recordOf('WLWLL')).toBe('');
    expect(formOf('WTWLL')).toBe('WDWLL');
    expect(isWonDrawnLost('21-11-5', 'nhl')).toBe(false);
    expect(isWonDrawnLost('7-7-3', 'soccer')).toBe(true);
  });
});

test('every language has every word of the cards', () => {
  const same = ['nhl.period', 'nfl.quarter']; // the same in every language
  const keys = ['status.aet', 'status.pens', 'status.after_extra_time', 'status.after_penalties', 'status.extra_time', 'status.postponed',
    'status.canceled', 'status.abandoned', 'status.suspended', 'status.delayed', 'event.own_goal', 'event.volley', 'event.penalty_try',
    'event.penalty_missed', 'event.run', 'event.penalties', 'event.shootout', 'event.loading_shootout', 'popup.bonus_points', 'popup.tries_for',
    'popup.tries_against', 'popup.status', 'popup.date', 'popup.events', 'popup.vs', 'game.tap_details', 'game.tap_espn', 'countdown.days',
    'countdown.hours', 'countdown.minutes', 'standings.by_league', 'standings.stale', 'bracket.first_leg', 'bracket.second_leg',
    'bracket.aggregate', 'bracket.advances', 'bracket.wins_final', 'bracket.wins_super_bowl', 'bracket.on_penalties', 'idle.hidden',
    'idle.always_show', 'idle.no_fixtures', 'idle.next_in', 'idle.switch', 'idle.after'];
  for (const key of [...keys, ...same]) expect(t(key)).not.toBe(key);
  for (const lang of ['nl', 'it', 'fr', 'es']) {
    // A word may look like English ("Status", "vs"); whole sentences may not.
    for (const key of keys.filter(k => t(k).split(' ').length > 3)) expect(translate(key, lang)).not.toBe(t(key));
  }
});

// ---- The cards themselves, without a browser: what their templates and popups say ----

describe('cards', () => {
  const tags = {};
  let popup;
  const text = (part) => {
    if (part === null || part === undefined || part === false || typeof part === 'function') return '';
    if (Array.isArray(part)) return part.map(text).join('');
    if (part.strings) return part.strings.map((s, i) => s + text(part.values[i])).join('');
    return String(part);
  };
  const words = (part) => text(part).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const card = (tag, attributes, config = {}, language = 'en') => {
    const c = Object.create(tags[`sports-live-${tag}`].prototype);
    c.setAttribute = () => {};
    c.setConfig({ entity: 'sensor.x', ...config });
    c._recentEventMatches = new Map();
    Object.defineProperty(c, 'hass', {
      value: { language, config: { time_zone: 'Europe/Amsterdam' }, states: { 'sensor.x': { state: 'x', attributes } } },
    });
    return c;
  };
  const shown = (tag, sport, match, language) => words(card(tag, { sport, matches: [match] }, {}, language).render());

  beforeAll(async () => {
    globalThis.window ??= globalThis;
    globalThis.HTMLElement ??= class {};
    globalThis.customElements = { define: (name, c) => { tags[name] = c; }, get: (name) => tags[name] };
    for (const file of ['Bracket/sports-live-bracket', 'Standings/sports-live-classifica', 'Matches/sports-live-matches',
      'Team/sports-live-team', 'Game/sports-live-game-card', 'Timeline/sports-live-timeline']) {
      // Another test file may have loaded the cards already; then they are defined there. "?sports" loads them afresh.
      await import(`../src/cards/${file}.js?sports`);
    }
  });
  beforeEach(() => {
    const node = () => ({ style: { setProperty() {} }, setAttribute() {}, addEventListener() {}, removeEventListener() {}, innerHTML: '' });
    const parts = {};
    popup = { ...node(), querySelector: (id) => (parts[id] ??= node()) };
    popup.words = () => words([popup.innerHTML, ...Object.values(parts).map(p => p.innerHTML)].join(' ').replaceAll('&#x27;', "'"));
    globalThis.document = {
      getElementById: () => null, createElement: () => popup, addEventListener() {}, removeEventListener() {}, body: { appendChild() {} },
    };
  });

  const row = (rank, team_name, zone, more) => ({
    rank, team_name, wins: '7', draws: '7', losses: '3', goal_difference: '+8', points: '28', ...(zone === undefined ? {} : { zone }), ...more });
  const zones = [{ color: '#81D6AC', text: 'Champions League' }, { color: '#B5E7CE', text: 'Europa League' }, { color: '#FF7F84', text: 'Relegation' }];
  const premierLeague = { sport: 'soccer', season: '2026-27', zones, competition_code: 'eng.1', standings_groups: [{
    name: '2026-27 English Premier League',
    standings: [row(4, 'Liverpool', 0), row(5, 'Aston Villa', 1), row(6, 'Leeds United'), row(18, 'Ipswich Town', 2)] }] };

  test("standings: ESPN's own zones as edge and key; no place 6 in Europe by our own guess", () => {
    const c = card('classifica', premierLeague);
    const html = text(c.render());
    expect(html.match(/inset 4px 0 0 #\w{6}/g)).toEqual(['#81D6AC', '#B5E7CE', '#FF7F84'].map(x => `inset 4px 0 0 ${x}`));
    expect(words(c.render())).toEndWith('Champions League Europa League Relegation');
    expect(html).not.toContain('class="zone-el');
    expect(words(c.render())).toStartWith('x 2026-27 · English Premier League #');
    expect(words(card('classifica', premierLeague, { zone_preset: 'serie_a' }).render())).not.toEndWith('Europa League Relegation');
  });

  test('standings: rugby has bonus points, soccer has none', () => {
    const titles = (sport) => { const c = card('classifica', { sport }); return c._fullColumns().map(col => c._colTitle(col)); };
    expect(titles('rugby')).toEqual(['P', 'W', 'D', 'L', '+/-', 'BP', 'Pts']);
    expect(titles('soccer')).toEqual(['P', 'W', 'D', 'L', '+/-', 'Pts']);
    const c = card('classifica', { sport: 'rugby' });
    expect(words(c._renderFullTable([row(1, 'Bristol Rugby', undefined, { wins: '6', draws: '0', losses: '2', goal_difference: '+55', bonus_points: '6', points: '30' })], 1)))
      .toEndWith('1 Bristol Rugby 8 6 0 2 +55 6 30');
  });

  test('standings: a World Cup group shows goal difference; NHL records have three numbers', () => {
    const c = card('classifica', { sport: 'soccer' });
    expect(words(c._renderCompactTable([row(1, 'Mexico', undefined, { wins: '3', draws: '0', losses: '0', goal_difference: '+6', points: '9' })], 1)))
      .toBe('# Team P W D L +/- Pts 1 Mexico 3 3 0 0 +6 9');
    const nhl = card('classifica', { sport: 'nhl' });
    expect(words(nhl._renderCompactTable([row(4, 'Florida Panthers', undefined, { wins: '21', losses: '11', ot_losses: '5', points: '47' })], 1)))
      .toBe('# Team W-L-OTL Pts 4 Florida Panthers 21-11-5 47');
  });

  test('standings: a table of 2022-23 is not shown as this season', () => {
    const c = card('classifica', { sport: 'rugby', season: 'N/A', standings_groups: [], stale_season: '2022-23' });
    expect(words(c.render())).toBe('🏉 No standings yet ESPN has no table for this season yet. Its newest one is from 2022-23.');
  });

  test('matches: time and score of every sport', () => {
    const line = (sport, m) => { const c = card('matches', { sport, matches: [m] }); return [c._matchTimeLabel(m), c._matchScore(m, 'home')]; };
    expect(line('soccer', worldCupFinal)).toEqual(['AET', '1']);
    expect(line('soccer', postponed)).toEqual(['Postponed', '-']);
    expect(line('rugby', bristol)).toEqual(['FT', '36']);
    expect(line('rugby', pau)).toEqual(['14:00', '-']);
    expect(line('nba', jazz)).toEqual(['Q4 3:06', '103']);
    expect(line('nhl', panthers)).toEqual(['P2 12:10', '2']);
    expect(line('mlb', reds)).toEqual(['TBD', '-']);
  });

  test('matches: finished games can be hidden in every sport', () => {
    for (const [sport, m] of [['soccer', worldCupFinal], ['rugby', bristol], ['nba', { ...jazz, state: 'post', status_detail: 'Final' }]]) {
      expect(words(card('matches', { sport, matches: [m] }, { show_finished_matches: false }).render())).not.toContain(m.home_team);
    }
  });

  test('matches popup: tries and cards, not goals', () => {
    const c = card('matches', { sport: 'rugby', matches: [bristol] });
    Object.assign(c, { showPopup: true, activeMatch: bristol });
    c.renderPopupToBody();
    expect(popup.words()).toContain("Try 5' Steven Luatua Conversion 5' James Williams");
    expect(popup.words()).not.toContain('Goal');
    expect(popup.words()).not.toContain('WLWLL');
  });

  test('team card: ball, record, clock and score', () => {
    expect(shown('team', 'rugby', bristol)).toStartWith('🏉 Gallagher Prem Finished Bristol Rugby 36 - 14 Full Time Newcastle Falcons');
    expect(shown('team', 'soccer', villa)).toContain('7W 7D 3L 2 - 0 Full Time');
    expect(shown('team', 'nhl', panthers)).toContain('21-11-5 2 - 0 P2 12:10');
    expect(shown('team', 'nba', jazz)).toContain('Q4 3:06');
    expect(shown('team', 'soccer', postponed)).not.toMatch(/0 - 0|Full Time|Finished/);
    expect(shown('team', 'rugby', pau)).not.toContain('0 - 0');
  });

  test('team popup: rugby ball and the name of the score in the timeline', () => {
    const c = card('team', { sport: 'rugby', matches: [bristol] });
    Object.assign(c, { showPopup: true, activeMatch: bristol });
    c.renderPopupToBody();
    expect(popup.words()).toContain("5' 🏉 Steven Luatua Bristol Rugby · Try");
    expect(popup.words()).toContain('🟨 Pouri Rakete-Stones');
    expect(popup.words()).not.toContain('⚽');
  });

  test('timeline: a try is a try, a missed penalty no goal, and key events include tries', () => {
    const rugby = shown('timeline', 'rugby', bristol);
    expect(rugby).toContain("36 - 14 · FT 5' 🏉 Try Bristol Rugby Steven Luatua");
    expect(rugby).not.toMatch(/⚽|Goal/);
    const missed = { type: 'penalty---missed', type_text: 'Penalty - Missed', clock: "70'", team: 'Leeds United', athletes: ['X'], scoring_play: false };
    expect(shown('timeline', 'soccer', { ...villa, key_events: [missed] })).toContain("70' ✕ Missed penalty");
    const key = card('timeline', { sport: 'rugby', matches: [bristol] }, { show_only_key: true });
    expect(words(key.render())).toContain('Steven Luatua');
  });

  test('game card: time, half and countdown of every sport', () => {
    expect(shown('game', 'soccer', { ...villa, state: 'in', status_detail: "67'", clock: "67'" })).toContain("67' 2nd Half");
    expect(shown('game', 'nba', jazz)).toContain('Q4 3:06 Indiana Pacers');
    expect(shown('game', 'rugby', bristol)).not.toContain('WLWLL');
    expect(shown('game', 'soccer', postponed)).not.toMatch(/0 – 0|Full Time|FINAL/);
    const later = { ...reds, date_iso: '2099-02-19T05:00Z' };
    expect(shown('game', 'mlb', { ...later, date: '19/02/2099' })).not.toMatch(/In \d+d/); // no start time yet
    expect(shown('game', 'mlb', { ...later, date: '19/02/2099 19:05' })).toMatch(/In \d+d \d+h/);
  });

  test('game popup: every event, in words', () => {
    card('game', { sport: 'rugby', matches: [bristol] })._showPopup({ ...bristol, attendance: 'N/A', venue: 'Ashton Gate', venue_city: 'N/A' }, '', '#000000', '#000000');
    expect(popup.words()).toContain("🏉 5' Steven Luatua · Try 🏉 5' James Williams · Conversion 🟨 6' Pouri Rakete-Stones");
    expect(popup.words()).toContain('Status Full Time');
    expect(popup.words()).not.toMatch(/N\/A|NaN|WLWLL/);
  });

  test('no English left in the Dutch game card', () => {
    expect(shown('game', 'soccer', villa, 'nl')).not.toMatch(/Tap |Full Time|FINAL/);
    expect(shown('game', 'nba', jazz, 'nl')).not.toMatch(/Tap |Quarter|Win Prob/);
  });

  const leg = (more) => ({ home_team: 'Arsenal', away_team: 'Real Madrid', home_score: 0, away_score: 0, state: 'pre', ...more });
  const tie = (more) => ({ team_a: { name: 'Arsenal' }, team_b: { name: 'Real Madrid' }, ...more });

  // Shape only: the Champions League has no knockout games yet.
  test("bracket: soccer in Home Assistant's zone, and no 0-0 before the game", () => {
    const planned = tie({ leg1: leg({ date: '2027-02-16T23:30Z' }), first_leg_date: '2027-02-16T23:30Z' });
    const rounds = [{ name: 'Round of 16', size: 8, ties: [planned] }];
    const shownTie = words(card('bracket', { sport: 'soccer', rounds }).render());
    expect(shownTie).toEndWith('Arsenal - - Real Madrid - - 17 Feb');
    expect(words(card('bracket', { sport: 'soccer', rounds }, { style: 'tree' }).render())).toContain('ARS - REA -');
  });

  test('bracket popup: the winner of the final does not "advance"', () => {
    const final = tie({ single: leg({ state: 'post', status_detail: 'AET', home_score: 1 }), winner_team: 'Arsenal', completed: true });
    const c = card('bracket', { sport: 'soccer', rounds: [{ name: 'Final', size: 1, ties: [final] }] });
    c._showTieDetail(final);
    expect(popup.words()).toContain('After extra time');
    expect(popup.words()).toEndWith('🏆 Arsenal wins the final');
  });
});
