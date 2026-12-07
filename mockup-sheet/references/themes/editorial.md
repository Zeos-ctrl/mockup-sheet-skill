# Editorial (default)

A magazine on the web: serif headlines at regular weight, italic for names, a serif to read in, small tracked sans
caps for everything that is metadata, warm paper, and a lot of air. Studied from The Fold, The Explora Journal,
Kinfolk, Letters from Venus and The New Yorker (see `research.md`).

There are two forms; pick one per project and say which:

- **Magazine** (the default, this file's tokens): serif-led, as above.
- **Brand**: a brand dressed as a magazine (White Coffee): **bold uppercase grotesk titles** under a small serif
  surtitle, sans body, charcoal and white sections. Use `.display.brand`; see `examples/coffee-shop`.

## Use it for

Magazines, journals, blogs and newsletters; long reads; brands with a story (cafés, restaurants, hotels, fashion,
craft), photographers, studios, culture and travel.

**Not for** dense data or tools (Bento), an offer that must be understood at a glance (Swiss), or something that has
to shout (Neobrutalism).

## Colour

Warm paper and near-black ink; a black section for a featured story; colour comes from photographs. At most one
rubric colour, and only if the brand has one (New Yorker red, It's Nice That purple); by default there is none.

| Token | Day | Night | Use |
|---|---|---|---|
| `--paper` | `#f5f1ea` (newsprint) | `#171615` | Ground. Plain white `#ffffff` for a gallery-like magazine (Kinfolk) |
| `--wash` | `#ebe5da` | `#211f1d` | Image wells, quiet bands |
| `--card` | `#fbf9f5` | `#1d1b1a` | Rare: a raised box |
| `--ink` | `#1b1917` | `#efe9df` | Type, filled buttons, the inverse highlight |
| `--muted` | `#6e685f` | `#9a9288` | Bylines, captions |
| `--rule` | `rgba(27,25,23,.22)` | `rgba(239,233,223,.2)` | Hairlines |
| `--dark` / `--on-dark` | `#1b1917` / `#f5f1ea` | `#0c0b0b` / `#efe9df` | A featured story's section |
| `--signal` | `#e2560f` | `#c2440a` | "Needs you" only (subscription failed, payment due) |

## Type

| Role | Free font (sheet) | Paid original | Size at 1920 | Notes |
|---|---|---|---|---|
| Headlines | Newsreader 300–400, optical size 72 | GT Super, Canela, Caslon | 64 / 112 / 160px | Regular or light, **not bold**; tracking −.025em; often centred; *italic for names* |
| Standfirst | Newsreader italic | same | 26–32px | Under the headline |
| Reading text | Newsreader 400, optical size ~12 | Caslon, Tiempos Text | 20px, line-height 1.55, max 680px | Drop cap on the first paragraph |
| Metadata, labels, buttons | Inter Tight 500 | Graphik, Labil | 12px, caps, tracking .1em | "INTERVIEW · OMAN · 8 MIN READ" |
| Brand form titles | Inter Tight 700 caps | Suisse Intl | 84–150px | Brand form only |

Alternatives: Fraunces + Manrope (warmer), Cormorant + Inter (fashion), Libre Caslon + Work Sans (newspaper).
Phone: headlines 40–56px, reading text 17px.

## Layout and placement

- **A masthead**: sections left, the wordmark centred (serif, or wide-tracked caps like Kinfolk), Subscribe right;
  a line of edition details (issue, season, date) above or below it.
- **Covers**: either an issue cover (centred "ISSUE 14 / *The slow issue*", the cover image centred in white space)
  or a photo with the headline set on it.
- **Contents**: a lead story (big photo, big headline), then a row of three or four, then a list with hairlines.
  Every story has a kicker line above its title and a byline under it.
- **Section headings** run a hairline to "View all" on the right.
- **Long reads**: centred headline and standfirst, the byline between rules, a wide photo, one 680px column, a pull
  quote breaking out of it, captioned photos, footnotes.
- **Emphasis**: a black block behind one headline line (The Fold), italic names, small caps.
- Margins 56px; sections 112px apart; centred compositions are normal here.

## Components

- **Radius 0.** Buttons are small outlined rectangles in sans caps, or a plain underlined link ("Read the story").
- **Story card**: kicker, serif title, a one-line standfirst, byline; the photo above it.
- **Pull quote** in large italic serif between rules.
- **Newsletter box**: outlined, a serif line ("Get the next issue"), an underlined input.
- **Notices**: thin outlined signal bars.

## Imagery

Photography carries the page: colour or black and white, generous crops, a caption under each in small sans. Issue
covers as objects. No icons or illustrations unless the magazine is about them.

## Motion

Quiet. Images settle into their frames (scale 1.06 → 1 over 1.6s); text fades in; title lines can rise in on a
cover; smooth scrolling is optional (the brand form uses it, after White Coffee). Reduced motion: none.

## Phone

One column; the masthead keeps the wordmark and Menu; covers stay full-screen; the reading column is the screen width
minus 20px margins; pull quotes stop breaking out.

## In the sheet

Frames scroll. Show the home or issue page, a section page, a long read, the newsletter sign-up, the 404.
