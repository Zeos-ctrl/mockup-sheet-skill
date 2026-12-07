# House style

The user's standing preferences, learned over a long design round on a dashboard. Apply them by default; a project's
own references and requests win where they differ. Add to this file when the user settles something new.

## Words

- **Plain, to-the-point English.** Every note says what the screen shows, then what to do. No system jargon
  ("p 0.86" becomes "86% sure"; "ingest" becomes "picked up").
- **Minimal.** Every tile has to earn its place; if a tile's meaning needs explaining, rename or cut it.
- Analysis text is short labelled paragraphs ("What happened", "What to do"), not bullet soup.

## Look

- **Dark-first greys** with a grey (not white) day theme. **One signal colour (orange) only for "needs you".** When
  nothing needs the user, nothing is orange.
- **Text on the signal colour is white in both themes.** Deepen the dark theme's signal (and glow base) until white
  reads on it, rather than switching to dark text.
- **Banners and notices are outlined**: a signal-coloured border all the way round, a clear background, text in the signal
  colour. Never a coloured side stripe.
- **Chromatic glow on what needs the user** (optional, worth offering): signal-coloured tiles get a gradient with a
  slowly drifting bright core, deeper corners, a light rim and a soft halo; a key card that needs a decision is signal-coloured
  with the same glow (switch the tokens inside it to the on-signal colours); banners get a glowing border. Keep it calmer in dark mode, keep dark patches away from text,
  and give the sheet an on/off switch.
- **One corner radius for everything**: buttons, inputs and segmented controls use the same radius as the tiles.
- **Bento tiles** on a dark ground; big light-weight numbers; mono uppercase labels; tabular figures.
- **Nav rail is the opposite of the page**: dark on the day theme, a soft light grey (not pure white) on the night theme. Icons only; hovering or
  tabbing into it widens it over the page to show each page's name. The page underneath doesn't move.
- **Styled form controls** (custom checkbox, inputs with a raised background inside tiles), never browser defaults.

## Pages

- **Every page fills the screen** at 1920×1080. The usual layout: the main content plus a 380px column on the right
  with a summary tile and an **Analysis** tile (what it means, what to do, anything unusual). Short lists get a
  chart or breakdown underneath instead of empty space.
- **Each page tells one story.** Pick the one question the page answers (e.g. "how fresh is the vault?") and lead
  with it; don't add charts for the sake of filling space (a page that doesn't need a chart doesn't get one).
- **Decisions as cards**: one item at a time like a profile (a big dot-matrix number, a half-circle gauge, the
  context, figures along the bottom), ✕ and + at the bottom with a count of what's left, a short undo.
- **Comparisons side by side** with "vs" between them and an analysis underneath: what differs, which is newer, the
  evidence, who it affects, a suggestion, and what each choice does.
- **An AI command palette (⌘K)** in every header for asking about the data: suggestions, a short answer, and source
  chips that link to the pages the answer came from. It reads, never acts.

## Charts (with the dataviz skill's rules)

- **One chart style everywhere**, the Overview's: the headline number and a one-line caption on the left, bars on the
  right, a dotted average line with its value in a pill, the latest bar picked out, hatching for a second part.
- **Segmented tick bars** for progress and breakdowns; **a square grid (waffle)** for counts of things; a **network
  map** of small square nodes, mono labels and thin curves for relationships.
- Grey shades only for magnitude, never category; a legend whenever there are two or more series; hover titles on
  marks. A chart in a tile that grows is redrawn to fill it, so its text never stretches.

## Motion

- **On entering a page**: bars grow from the baseline (staggered), tick bars light left to right, squares fade in, big
  numbers count up to their value. Replays each time the page comes back into view.
- **Pulsing placeholders** on tiles whose data is fetched live, until it arrives; everything already known shows at once.
- Small, purposeful motions elsewhere (a card flying off, a wheel snapping). **Reduced motion shows everything at once.**
- **No animation libraries**: CSS animations, one IntersectionObserver, requestAnimationFrame for count-ups. Keep it
  cheap: `content-visibility` on off-screen frames, `contain` on tiles, no `backdrop-filter` blur on big areas.

## Phone

- **iPhone-sized with real safe areas** (Dynamic Island, home indicator), beside its desktop page at the same height.
- **Navigation is one small floating button** (a four-square icon with the total that needs the user), above the home
  indicator. It opens **half a wheel of every page** rising out of the button: drag to turn, it snaps; the page at the
  top is picked, filled in, and named large above the wheel; tap the top slice to open it.
- Stat tiles two across; long detail (e.g. the scoring breakdown) stays on desktop and the full page.

## Working with references

- **Never pair a serif with a mono.** Two voices means a sans and a serif, or a sans and a mono, not all three. When a
  reference pairs a sans with a serif (as White Coffee does), small labels go in the sans, uppercase and tracked.
- **A strong reference's layout wins over this file's dashboard layout.** For a marketing or shop site modelled on a
  specific site, follow its section order, type scale, colours and scroll effects closely; keep only the rules here that
  don't fight it (one signal colour for "needs you", outlined notices, real copy).
- **Show the pages first.** In the sheet, order the groups so the site's pages come before System and the component
  gallery, and keep the gallery to the few components worth building from.
- **Product images**: generate packshots in CSS in the reference's photographic style rather than leaving grey boxes;
  for atmosphere photos, use free placeholders (CC0 / CC BY-SA, credited), keep them out of git, and fall back to a grey
  panel when they're missing.

The user often sends images (a dashboard screenshot, a GIF of a network map, a phone mock-up, a radial chart) and
asks for the look of one part. Take the specific idea (the chart layout, the node style, the wheel), not the whole
look, and say in the notes which reference each part came from.
