# Sports Live Card — Lovelace Cards for Home Assistant

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-orange)](https://hacs.xyz)
[![Release](https://img.shields.io/github/v/release/andrejkurlovic/ha-sports-live-card)](https://github.com/andrejkurlovic/ha-sports-live-card/releases)

A collection of Lovelace cards for the [Sports Live](https://github.com/andrejkurlovic/ha-sports-live) integration. Display live scores, standings, fixtures, brackets, lineups, and news on your Home Assistant dashboard.

> Built on top of [Bobsilvio/calcio-live-card](https://github.com/Bobsilvio/calcio-live-card). Updated to discover both `sports_live_*` and `calciolive_*` entity prefixes so your existing dashboards keep working.

---

## Prerequisites

Install the **Sports Live** backend integration first:
→ [andrejkurlovic/ha-sports-live](https://github.com/andrejkurlovic/ha-sports-live)

---

## Installation

### Via HACS (recommended)

1. Open HACS → **Frontend** → ⋮ → **Custom repositories**
2. Add `https://github.com/andrejkurlovic/ha-sports-live-card` — category **Lovelace**
3. Find **Sports Live Card** and install it
4. HACS automatically registers the resource — hard-refresh your browser (Ctrl+F5 / Cmd+Shift+R)

### Manual

1. Download `dist/sports-live-card.bundle.js` from the [latest release](https://github.com/andrejkurlovic/ha-sports-live-card/releases/latest)
2. Upload it to `/config/www/`
3. Add as a resource: **Settings → Dashboards → Resources → Add resource**
   - URL: `/local/sports-live-card.bundle.js`
   - Resource type: **JavaScript module**
4. Hard-refresh your browser

---

## Cards

All cards support the Lovelace **visual editor** — click the pencil icon on any card to configure it without writing YAML.

### Matches card

Shows the full scoreboard for a competition.

```yaml
type: custom:sports-live-matches
entity: sensor.sports_live_matches_eng_1
```

The list automatically scrolls to whichever match currently matters most —
the live match, or if nothing is live, the next upcoming one — and keeps it
at the top. You can still scroll up/down to browse past or future matches;
after ~18 seconds without touching the list it scrolls back to that match.

`max_events_total` is also centered on that same match rather than counted
from one end of the schedule: e.g. `max_events_total: 10` shows roughly 5
matches before it and 4-5 after, regardless of `reverse_order` (which only
flips display direction, not which matches are selected).

If the auto-scroll ever doesn't land where expected, open your browser's
devtools console — it logs `[sports-live-matches] scrolled to focus` (or
`scroll-to-focus skipped`) with the match key and the scroll container's
`scrollTop`/`scrollHeight`/`clientHeight` every time it runs, which is
enough to diagnose without guessing.

**Entity filter:** `sensor.sports_live_matches_*` or `sensor.calciolive_all_*`

---

### Standings card

Shows the league table.

```yaml
type: custom:sports-live-classifica
entity: sensor.sports_live_standings_eng_1
```

Supports soccer standings (P/W/D/L/GD/Pts) and rugby standings (P/W/D/L/PD/BP/Pts; tries when you tap a team).
Where ESPN marks places (Champions League, relegation, knocked out) the rows get a thin coloured edge, with
ESPN's own words in a key under the table. `zone_preset` or `zone_config` in the card still wins over that.

**NFL:** tables are per conference; add `view: division` (or choose "By division" in the editor) for
the 8 divisions, leader first. `selected_group: American Football Conference` then shows only its four.

**Entity filter:** `sensor.sports_live_standings_*` or `sensor.calciolive_classifica_*`

---

### Team card

Shows the next or current match for a tracked team.

```yaml
type: custom:sports-live-team
entity: sensor.sports_live_next_arsenal
```

Displays: opponent, date/time, venue, result, goalscorers, **UK broadcast channel** (`broadcast_uk` attribute), and formation if available.

**Entity filter:** `sensor.sports_live_next_*` or `sensor.calciolive_next_*`

---

### Bracket card

Shows the knockout bracket or playoff tree.

```yaml
type: custom:sports-live-bracket
entity: sensor.sports_live_bracket_uefa_champions
```

Supports: two-legged ties (soccer), single-game rounds (NFL playoffs: Wild Card → Championship), and aggregate scores.

**NFL playoff picture:** before the playoffs this card shows who would play whom if the season ended
today: the 7 places per conference, the wild card games and the teams still in the hunt. Nothing to
set up; the real bracket takes over as soon as ESPN lists the first real playoff game.

**NFL MVP race and player leaders:** add the card again with `show: mvp` or `show: leaders` (in the
editor: "Show (NFL)"). The MVP order is that of the bookmakers' favourites, without odds, and is not a
vote; the card stays away when there is no list. Leaders are the top three in six categories.

**Entity filter:** `sensor.sports_live_bracket_*` or `sensor.calciolive_bracket_*`

---

### Lineup card

Shows the starting lineup and bench for the next match.

```yaml
type: custom:sports-live-lineup
entity: sensor.sports_live_next_arsenal
```

Available for soccer (when ESPN provides lineup data before kick-off).

**Entity filter:** `sensor.sports_live_next_*` or `sensor.calciolive_next_*`

---

### News card

Shows the latest headlines.

```yaml
type: custom:sports-live-news
entity: sensor.sports_live_news_eng_1
```

**Entity filter:** `sensor.sports_live_news_*` or `sensor.calciolive_news_*`

---

### Timeline card

Shows in-match event timeline (soccer: goals, cards, subs; rugby: tries, kicks, cards).

```yaml
type: custom:sports-live-timeline
entity: sensor.sports_live_next_arsenal
```

**Entity filter:** `sensor.sports_live_next_*` or `sensor.calciolive_next_*`

---

## UK Broadcast Information

The Sports Live integration sets a `broadcast_uk` attribute on every match (e.g. `"Sky Sports / TNT Sports"`). The Team card renders this automatically when present. For the Matches card, it is available in the raw `matches` attribute list for template sensors or custom automations.

---

## Running Both Card Bundles Together (Option B)

This bundle registers `sports-live-*` element names only. The original `calcio-live-card` bundle registers `calcio-live-*` names. **Both can be installed simultaneously with no clashes.**

- Use `sports-live-card` for `sports_live_*` entities (this integration)
- Keep `calcio-live-card` if you have existing dashboards using `calcio_live_*` sensors

Card editors in both bundles discover both entity prefixes (`sensor.sports_live_*` and `sensor.calciolive_*`) so the visual editor always finds your entities.

---

## Upstream Attribution

Forked from [Bobsilvio/calcio-live-card](https://github.com/Bobsilvio/calcio-live-card) — original soccer-only Lovelace cards. Original work copyright Bobsilvio, MIT licence.

---

## Licence

MIT — see [LICENSE](LICENSE).
