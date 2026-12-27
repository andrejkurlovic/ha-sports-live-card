// Run with `bun test`. One test for each NFL mistake that was on the cards.
import { beforeAll, describe, expect, test } from 'bun:test';
import { t as translate } from '../src/i18n.js';
import { logoOnError, LOGO_ONERROR, teamLogo } from '../src/logo-fallback.js';
import {
  gameTime, hasScore, leagueLine, photoOf, photoOnError, scoreWord, teamLogoOf, teamPage, timeIsOpen, withPlaces,
} from '../src/nfl.js';

const t = (key, vars) => translate(key, 'en', vars);

// A real game of week 16, as the sensor stores it (26 Dec 2026). The other states are made from it.
const live = {
  event_id: '401873145', state: 'in', status: 'In Progress', status_detail: '2:20 - 3rd Quarter', clock: '2:20',
  period: 3, week: 16, season_type: 2, home_team: 'Indianapolis Colts', away_team: 'Cincinnati Bengals',
  home_score: '16', away_score: '27', date: '26/12/2026 22:30',
};
const final = { ...live, event_id: '401873140', state: 'post', status: 'Final', status_detail: 'Final', clock: '0:00', period: 4 };
const planned = {
  ...live, event_id: '401873144', state: 'pre', status: 'Scheduled', status_detail: 'Sun, December 27th at 1:00 PM EST',
  clock: '0:00', period: 0, home_score: '0', away_score: '0', date: '27/12/2026 19:00',
};
// ESPN's words here are my best knowledge: there is no saved answer with overtime or a postponed game.
const overtime = { ...live, status_detail: '8:14 - OT', clock: '8:14', period: 5 };
const finalOvertime = { ...final, status_detail: 'Final/OT', period: 5 };
const postponed = { ...final, status: 'Postponed', status_detail: 'Postponed', period: 0, home_score: '0', away_score: '0' };

describe('where the game is', () => {
  test('quarter and clock as ESPN sends them', () => expect(gameTime(live, t)).toBe('Q3 2:20'));
  test('final, not full time', () => expect(gameTime(final, t)).toBe('Final'));
  test('overtime', () => {
    expect(gameTime(overtime, t)).toBe('OT 8:14');
    expect(gameTime({ ...overtime, period: 6 }, t)).toBe('2OT 8:14');
    expect(gameTime(finalOvertime, t)).toBe('Final/OT');
  });
  test('halftime and the end of a quarter', () => {
    expect(gameTime({ ...live, status: 'Halftime', status_detail: 'Halftime', period: 2 }, t)).toBe('Halftime');
    expect(gameTime({ ...live, status: 'End of Period', status_detail: 'End of 1st Quarter', period: 1 }, t)).toBe('End Q1');
  });
  test('a postponed game is not a final and has no score', () => {
    expect(gameTime(postponed, t)).toBe('Postponed');
    expect(hasScore(postponed)).toBe(false);
    expect(hasScore(finalOvertime)).toBe(true);
  });
  test('a bracket game carries no period, only the text', () => {
    const leg = (state, status_detail, clock) => gameTime({ state, status_detail, clock }, t);
    expect(leg('in', '2:20 - 3rd Quarter', '2:20')).toBe('Q3 2:20');
    expect(leg('in', '8:14 - 2nd OT', '8:14')).toBe('2OT 8:14');
    expect(leg('post', 'Final/2OT', '0:00')).toBe('Final/2OT');
    expect(leg('post', 'Final', '0:00')).toBe('Final');
  });
  test('nothing for a planned game', () => {
    expect(gameTime(planned, t)).toBe('');
    expect(timeIsOpen(planned)).toBe(false);
    expect(timeIsOpen({ ...planned, date: '10/01/2027' })).toBe(true);
  });
  test('week and round', () => {
    expect(leagueLine(live, t)).toBe('NFL · Week 16');
    expect(leagueLine({ ...live, season_type: 1, week: 2 }, t)).toBe('NFL · Preseason week 2');
    expect(leagueLine({ ...live, season_type: 3, week: 1, round: 'AFC Wild Card Playoffs' }, t)).toBe('NFL · AFC Wild Card Playoffs');
    expect(leagueLine({}, t)).toBe('NFL');
  });
});

test('a field goal is not a touchdown', () => {
  expect([7, 6, 3, 1, 2, undefined].map(n => scoreWord(n, t)))
    .toEqual(['Touchdown', 'Touchdown', 'Field goal', 'Extra point', 'Score', 'Score']);
});

test('team page from both kinds of logo address', () => {
  const page = 'https://www.espn.com/nfl/team/_/name/ind';
  expect(teamPage('https://a.espncdn.com/i/teamlogos/nfl/500/scoreboard/ind.png')).toBe(page);
  expect(teamPage('https://a.espncdn.com/i/teamlogos/nfl/500/ind.png')).toBe(page);
  expect(teamPage('https://a.espncdn.com/i/teamlogos/soccer/500/359.png')).toBe('https://www.espn.com/soccer/team/_/id/359');
  expect(teamPage('')).toBe('');
});

describe('logos on the dark skin', () => {
  const at = (path) => `https://a.espncdn.com/i/teamlogos/${path}.png`;
  // Runs an `onerror` text the way a browser does, each time the picture fails to load.
  const failing = (src, onerror) => {
    const img = { src, onerror: new Function(onerror), classList: { add() {} } };
    const seen = [img.src];
    while (img.onerror && seen.length < 9) { img.onerror(); seen.push(img.src); }
    return seen;
  };

  test("ESPN's own dark addresses, for clubs of every sport and not for flags", () => {
    expect(teamLogo(at('nfl/500/nyg'), true)).toBe(at('nfl/500-dark/nyg'));
    expect(teamLogo(at('nfl/500/scoreboard/nyj'), true)).toBe(at('nfl/500-dark/scoreboard/nyj'));
    expect(teamLogo(at('nfl/500/nyg'), false)).toBe(at('nfl/500/nyg'));
    expect(teamLogo(at('soccer/500/367'), true)).toBe(at('soccer/500-dark/367'));
    expect(teamLogo(at('rugby/teams/500/25900'), true)).toBe(at('rugby/teams/500-dark/25900'));
    expect(teamLogo(at('mlb/500/scoreboard/sd'), true)).toBe(at('mlb/500-dark/scoreboard/sd'));
    expect(teamLogo(at('countries/500/esp'), true)).toBe(at('countries/500/esp'));
    expect(logoOnError(at('countries/500/esp'), true)).toBe(LOGO_ONERROR);
    expect(teamLogo('', true)).toStartWith('data:image/svg+xml');
  });
  test('dark, then normal, then the shield, and then it stops', () => {
    const url = at('nfl/500/nyg');
    const seen = failing(teamLogo(url, true), logoOnError(url, true));
    expect(seen.slice(0, 2)).toEqual([at('nfl/500-dark/nyg'), url]);
    expect(seen[2]).toStartWith('data:image/svg+xml');
    expect(seen).toHaveLength(3);
  });
  test('a player: photo, dark logo, normal logo, shield', () => {
    const player = { id: '1', abbrev: 'LAR' };
    const seen = failing(photoOf(player, true), photoOnError(player, true));
    expect(seen.slice(1, 3)).toEqual([at('nfl/500-dark/lar'), at('nfl/500/lar')]);
    expect(seen[3]).toStartWith('data:image/svg+xml');
    expect(seen).toHaveLength(4);
  });
});

describe('players', () => {
  const purdy = { id: '4361741', name: 'Brock Purdy', abbrev: 'SF', value: 32 };
  test('photo, then logo, then shield', () => {
    expect(photoOf(purdy)).toBe('https://a.espncdn.com/i/headshots/nfl/players/full/4361741.png');
    expect(photoOf({ ...purdy, id: '' })).toBe('https://a.espncdn.com/i/teamlogos/nfl/500/sf.png');
    expect(photoOnError(purdy)).toContain('/nfl/500/sf.png');
    expect(teamLogoOf("x');alert(1)//")).toBe('https://a.espncdn.com/i/teamlogos/nfl/500/xalert.png');
    expect(teamLogoOf('')).toStartWith('data:image/svg+xml');
  });
  test('equal numbers share a place', () => {
    expect(withPlaces([{ value: 32 }, { value: 32 }, { value: 31 }]).map(p => p.place)).toEqual([1, 1, 3]);
  });
});

test('every language has the new words', () => {
  for (const lang of ['nl', 'it', 'fr', 'es']) {
    for (const key of ['players.mvp', 'players.bookmakers', 'players.leaders', 'leader.passingYards', 'nfl.week', 'col.ties', 'col.pf']) {
      expect(translate(key, lang)).not.toBe(key);
    }
    expect(translate('players.bookmakers', lang)).not.toBe(translate('players.bookmakers', 'en'));
  }
});

// ---- The cards themselves, without a browser: what their templates say ----

describe('cards', () => {
  const tags = {};
  const text = (part) => {
    if (part === null || part === undefined || part === false || typeof part === 'function') return '';
    if (Array.isArray(part)) return part.map(text).join('');
    if (part.strings) return part.strings.map((s, i) => s + text(part.values[i])).join('');
    return String(part);
  };
  const words = (part) => text(part).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const card = (tag, attributes, config = {}) => {
    const c = Object.create(tags[tag].prototype);
    c.setAttribute = () => {};
    c.setConfig({ entity: 'sensor.x', ...config });
    Object.defineProperty(c, 'hass', {
      value: { language: 'en', config: { time_zone: 'Europe/Amsterdam' }, states: { 'sensor.x': { state: 'x', attributes } } },
    });
    return c;
  };

  beforeAll(async () => {
    globalThis.window ??= globalThis;
    globalThis.HTMLElement ??= class {};
    globalThis.customElements = { define: (name, c) => { tags[name] = c; }, get: (name) => tags[name] };
    await import('../src/cards/Bracket/sports-live-bracket.js');
    await import('../src/cards/Standings/sports-live-classifica.js');
    await import('../src/cards/Matches/sports-live-matches.js');
    await import('../src/cards/Team/sports-live-team.js');
    await import('../src/cards/Game/sports-live-game-card.js');
  });

  const steelers = { rank: 6, team_name: 'Pittsburgh Steelers', wins: '8', losses: '5', draws: '1', games_behind: '4', streak: 'T', win_pct: '.607' };

  test('standings: ties have a column and the record has the right title', () => {
    const c = card('sports-live-classifica', { sport: 'nfl' });
    expect(words(c._renderFullTable([steelers], 1))).toBe('# Team W L T GB Strk PCT 6 Pittsburgh Steelers 8 5 1 4 T .607');
    expect(words(c._renderCompactTable([steelers], 1))).toBe('# Team W-L-T PCT 6 Pittsburgh Steelers 8-5-1 .607');
    const bills = { ...steelers, team_name: 'Buffalo Bills', wins: '11', losses: '3', draws: '0' };
    expect(words(c._renderCompactTable([bills], 1))).toStartWith('# Team W-L PCT');
    expect(card('sports-live-classifica', { sport: 'nba' })._colTitle({ key: 'record' })).toBe('W-L');
  });

  test('standings: the team cell stays a table cell, so the line under a row is straight', () => {
    const css = String(tags['sports-live-classifica'].styles[1]);
    const rule = css.match(/\n\s*\.team-cell \{([^}]*)\}/)[1];
    expect(rule).not.toContain('display');
  });

  test('every card asks for the dark logo on the dark skin and the normal one on the light skin', () => {
    const url = 'https://a.espncdn.com/i/teamlogos/nfl/500/scoreboard/nyg.png';
    const game = { ...final, home_logo: url, away_logo: url };
    const team = { seed: 1, name: 'Giants', record: '8-5-1', logo: url };
    const picture = { conferences: [{ name: 'NFC', bye: team, games: [{ home: team, away: team }], hunt: [team] }] };
    const shown = {
      'sports-live-matches': { matches: [game] },
      'sports-live-team': { matches: [game] },
      'sports-live-game': { matches: [game] },
      'sports-live-bracket': { rounds: [], playoff_picture: picture },
      'sports-live-classifica': { standings_groups: [{ name: 'NFC', standings: [{ ...steelers, team_logo: url }] }] },
    };
    for (const [tag, attributes] of Object.entries(shown)) {
      for (const skin of ['dark', 'light']) {
        const c = card(tag, { sport: 'nfl', ...attributes }, { skin });
        c._recentEventMatches = new Map();
        expect(text(c.render()).includes('/500-dark/')).toBe(skin === 'dark');
      }
    }
  });

  test('standings: the ball fits the sport', () => {
    const icon = (sport) => text(card('sports-live-classifica', { sport })._renderHeader({ state: '' }, '', {}, [{}], false))
      .match(/data-icon="([^"]*)"/)[1];
    expect(['nfl', 'nba', 'nhl', 'mlb', 'rugby', 'soccer', ''].map(icon)).toEqual(['🏈', '🏀', '🏒', '⚾', '🏉', '⚽', '⚽']);
  });

  test('standings: soccer columns are unchanged', () => {
    const c = card('sports-live-classifica', { sport: 'soccer' });
    expect(c._fullColumns().map(col => c._colTitle(col))).toEqual(['P', 'W', 'D', 'L', '+/-', 'Pts']);
  });

  test('matches: time, score and week', () => {
    const c = card('sports-live-matches', { sport: 'nfl', matches: [final, live, planned, postponed] });
    expect([final, live, planned, postponed].map(m => c._matchTimeLabel(m))).toEqual(['Final', 'Q3 2:20', '19:00', 'Postponed']);
    expect(c._matchTimeLabel({ ...planned, date: '10/01/2027' })).toBe('TBD');
    expect([final, planned, postponed].map(m => c._matchScore(m, 'home'))).toEqual(['16', '-', '-']);
    expect(c._matchKeyOf(final)).not.toBe(c._matchKeyOf(live)); // same two teams, another game
  });

  test('matches: finished games can be hidden', () => {
    const c = card('sports-live-matches', { sport: 'nfl', matches: [final, planned] }, { show_finished_matches: false });
    c._recentEventMatches = new Map();
    const shown = words(c.render());
    expect(shown).toContain('19:00');
    expect(shown).toContain('Week 16');
    expect(shown).not.toContain('Final');
  });

  test('matches: soccer still says FT', () => {
    expect(card('sports-live-matches', { sport: 'soccer' })._matchTimeLabel({ state: 'post', clock: "90'" })).toBe('FT');
  });

  test('team: 8-5-1 is five losses and one tie, not five draws', () => {
    expect(words(card('sports-live-team', { sport: 'nfl' })._renderRecord('8-5-1'))).toBe('8-5-1');
    expect(words(card('sports-live-team', { sport: 'soccer' })._renderRecord('8-5-1'))).toBe('8W 5D 1L');
  });

  test('team and game card say league, week, quarter and final', () => {
    const team = (m) => words(card('sports-live-team', { sport: 'nfl', matches: [m] }).render());
    const game = (m) => words(card('sports-live-game', { sport: 'nfl', matches: [m] }).render());
    for (const show of [team, game]) {
      expect(show(live)).toContain('NFL · Week 16');
      expect(show(live)).toContain('Q3 2:20');
      expect(show(overtime)).toContain('OT 8:14');
      expect(show(overtime)).not.toContain('5th');
      expect(show(finalOvertime)).toContain('Final/OT');
      expect(show(final)).not.toContain('Full Time');
    }
  });

  const leg = { home_team: 'Denver Broncos', away_team: 'New England Patriots', home_score: 0, away_score: 0, note: 'AFC Wild Card Playoffs' };
  const tie = (single) => ({
    team_a: { name: 'Denver Broncos' }, team_b: { name: 'New England Patriots' },
    single: { ...leg, ...single }, first_leg_date: single.date,
  });
  const rounds = (single) => [{ name: 'AFC Wild Card Playoffs', size: 1, ties: [tie(single)] }];

  test("bracket: the day in Home Assistant's zone, and no 0-0 before the game", () => {
    const planned = { state: 'pre', date: '2027-01-10T01:15Z' };
    const c = card('sports-live-bracket', { sport: 'nfl', rounds: rounds(planned) });
    expect(words(c.render())).toEndWith('Denver Broncos - New England Patriots - 10 Jan');
    Object.assign(c.hass.config, { time_zone: 'America/New_York' });
    expect(words(c.render())).toEndWith('9 Jan');
  });

  test('bracket: always a list for the NFL', () => {
    const c = card('sports-live-bracket', { sport: 'nfl', rounds: rounds({ state: 'post', status_detail: 'Final/OT', home_score: 20, away_score: 17 }) }, { style: 'tree' });
    expect(text(c.render())).not.toContain('tree-wrap');
    expect(words(c.render())).toContain('Final/OT');
  });

  const player = (place, name, id) => ({ place, name, id, position: 'QB', team: 'San Francisco 49ers', abbrev: 'SF' });

  test('MVP race: in order, with the source in words, and gone without a list', () => {
    const mvp_race = [player(1, 'Brock Purdy', '4361741'), player(2, 'Josh Allen', '3918298')];
    const c = card('sports-live-bracket', { sport: 'nfl', mvp_race }, { show: 'mvp' });
    expect(words(c.render())).toBe("🏅 MVP race Bookmakers' favourites 1 Brock Purdy QB · San Francisco 49ers 2 Josh Allen QB · San Francisco 49ers");
    expect(c.nothingToShow).toBe(false);
    const none = card('sports-live-bracket', { sport: 'nfl' }, { show: 'mvp' });
    expect(words(none.render())).toBe('');
    expect(none.nothingToShow).toBe(true);
  });

  test('leaders: half sacks stay half, thousands are readable', () => {
    const player_leaders = { season: '2026', season_type: 2, categories: [
      { name: 'passingYards', players: [{ id: '1', name: 'Jordan Love', team: 'Packers', abbrev: 'GB', value: 4147 }] },
      { name: 'sacks', players: [{ id: '2', name: 'Boye Mafe', team: 'Bengals', abbrev: 'CIN', value: 13.5 }] }] };
    const c = card('sports-live-bracket', { sport: 'nfl', player_leaders }, { show: 'leaders' });
    expect(words(c.render())).toBe(
      '🏈 Player leaders 2026 · Regular season Passing yards 1 Jordan Love Packers 4,147 Sacks 1 Boye Mafe Bengals 13.5');
  });
});
