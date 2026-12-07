# Bento

Everything in its own rounded tile, packed into a grid like a bento box: dense but calm. Dark-first greys, big light
numbers, mono labels, and one orange for what needs you. This is the style the house rules were first learned on (a
long design round on a dashboard), and it carries the dashboard conventions below. Think Linear, Vercel's dashboard,
Apple's feature grids.

## Use it for

Dashboards and admin tools, analytics, internal tools, SaaS app interfaces, account and settings areas, monitoring,
and feature grids on landing pages.

**Not for** long reads, storytelling and brand sites (use Editorial), or corporate sites that need to feel open and
formal (use Swiss).

## Colour

Greys that are dark first, with a grey (not white) day theme. **One signal colour, orange, only for "needs you"**:
when nothing needs the user, nothing is orange. Grey shades only for magnitude in charts, never for categories.

| Token | Day | Night | Use |
|---|---|---|---|
| `--paper` | `#e4e4e1` | `#0f0f10` | Ground |
| `--card` | `#f3f3f1` | `#1a1a1c` | Tiles |
| `--wash` | `#e9e9e6` | `#232326` | Inputs and wells inside tiles (raised against the tile) |
| `--ink` | `#151515` | `#ececec` | Type |
| `--muted` | `#707070` | `#8a8a8f` | Labels, secondary text |
| `--rule` | `#cfcfcb` | `#2c2c30` | Lines inside tiles |
| `--dark` / `--on-dark` | `#1c1c1e` / `#ececec` | `#d9d9d6` / `#151515` | The nav rail: the opposite of the page |
| `--accent` | `#151515` | `#ececec` | Same as ink: no brand colour competes with the signal |
| `--signal` | `#e2560f` | `#c2440a` | "Needs you"; white text on it in both themes |

## Type

A sans for everything people read, a mono for labels and figures. No serif.

| Role | Free font (sheet) | Paid original to suggest | Size at 1920 | Notes |
|---|---|---|---|---|
| Big numbers | Inter 300 | Söhne, SF Pro | 48–88px | Light weight, tabular figures, tracking −.03em |
| Headings | Inter 500 | same | 22–28px | Sentence case |
| Body | Inter 400 | same | 15–16px, line-height 1.45 | |
| Labels | JetBrains Mono 500 | Berkeley Mono, Söhne Mono | 11–12px | Uppercase, tracking .08em, muted |

Alternatives: Geist + Geist Mono, IBM Plex Sans + IBM Plex Mono. Phone: numbers 36–48px, body 15px.

## Layout and placement

- **Every page fills the screen** at 1920×1080: the main content plus a **380px column on the right** with a summary
  tile and an **Analysis** tile (what it means, what to do, anything unusual). Short lists get a chart or breakdown
  under them instead of empty space.
- **Tiles on a grid**: 12 columns, 12–16px gaps, tiles spanning 3, 4, 6 or 12 columns and one or two rows; 24px
  padding inside a tile (`.tiles` and `.cell` in `bento.css`).
- **Each page tells one story**: lead with the one question the page answers; no charts for the sake of filling space.
- **Decisions as cards**: one item at a time like a profile (a big dot-matrix number, a half-circle gauge, the
  context, figures along the bottom), ✕ and + at the bottom with a count of what's left, a short undo.
- **Comparisons side by side** with "vs" between them and an analysis underneath.
- **Nav rail** on the left, the opposite of the page (dark on the day theme, soft light grey at night), icons only;
  hovering or tabbing in widens it over the page with each page's name. The page underneath doesn't move.
- **A command palette (⌘K)** in every header for asking about the data: suggestions, a short answer, source chips. It
  reads, never acts.

## Components

- **One radius, 14px**, for tiles, buttons, inputs and segmented controls alike.
- **Stat tiles**: a mono label, a big light number, a one-line caption.
- **Styled controls**: custom checkboxes, segmented controls, inputs raised (`--wash`) inside tiles.
- **Banners** outlined in the signal colour all the way round; never a coloured side stripe.
- **Glow (optional, offer it)**: signal tiles get a gradient with a slowly drifting bright core, deeper corners, a
  light rim and a soft halo; calmer at night; an on/off switch in the sheet.

## Charts (with the dataviz skill's rules)

- **One chart style everywhere**: the headline number and a one-line caption on the left, bars on the right, a dotted
  average line with its value in a pill, the latest bar picked out, hatching for a second part.
- **Segmented tick bars** for progress and breakdowns; **a square grid (waffle)** for counts; a **network map** of
  small square nodes, mono labels and thin curves for relationships.
- A legend whenever there are two or more series; hover titles on marks; a chart in a growing tile is redrawn to fill
  it, so its text never stretches.

## Imagery

Little: the data is the picture. Small product screenshots or icons inside tiles; avatars as initials in circles.

## Motion

On entering a page: bars grow from the baseline (staggered), tick bars light left to right, squares fade in, big
numbers count up. Pulsing placeholders on tiles still loading; everything already known shows at once. Small,
purposeful motions elsewhere (a card flying off, a wheel snapping). Keep it cheap: `content-visibility` on off-screen
frames, `contain` on tiles, no `backdrop-filter` blur on big areas.

## Phone

Stat tiles two across; long detail stays on desktop. **Navigation is one small floating button** (a four-square
icon with the total that needs the user) above the home indicator, opening **half a wheel of every page**: drag to
turn, it snaps, the top page is named large above the wheel; tap the top slice to open it.

## In the sheet

Frames don't scroll: every page fits 1920×1080 (measure the share of each page body below the lowest content). Show
the overview, each main page, a decision card, a comparison, the command palette, empty, loading and error states.
