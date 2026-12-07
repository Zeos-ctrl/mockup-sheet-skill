# Neobrutalism

Brutalism made friendly and usable: a pale tinted page, 2px black outlines, 4px hard shadows, one signature colour,
a friendly heavy grotesk in sentence case, highlighter blocks behind key words, stars, and things that lift and
press. Studied from Gumroad, RetroUI, neobrutalism.dev and Feastables; raw brutalism from Awwwards' *Brutalism*
collection (see `research.md`).

There are two forms; pick one and say which:

- **Neobrutalism** (the default, this file's tokens): as above.
- **Raw brutalism**: only when the user asks for it by name. One flat saturated field across the whole screen
  (electric blue `#0000ff`, orange-red `#ff4400`, black), default-looking or monospace type, often tiny, plain
  underlined links, huge overlapping type, terminal motifs. **No shadows, no outlines, no radius.**

## Use it for

Creator tools and indie products, launches, events and fairs, newsletters, communities, snacks and drinks for a young
audience, portfolios that want personality.

**Not for** finance, health or law (Swiss), long reading (Editorial), tools people use all day (the shadows and colour get tiring).

## Colour

| Token | Day | Night | Use |
|---|---|---|---|
| `--paper` | `#f4f4f0` | `#121212` | Ground; or grid paper (`.paper-grid`); or a pale tint (`#fff4d6`, `#dcebfe`) |
| `--card` | `#ffffff` | `#1c1c1c` | Boxes |
| `--ink` / `--rule` | `#000000` | `#f4f4f0` | Type, outlines, shadows |
| `--accent` | `#ff90e8` (signature pink) | same | The brand's one colour: buttons, highlighter, big shapes |
| `--sup1`, `--sup2` | `#ffc900` yellow, `#5294ff` blue | same | Supporting, smaller areas. `--sup3` `#05e17a` only if needed |
| `--signal` | `#ff4d50` | `#ff5d60` | Errors and "needs you" only; never decoration |

Coloured surfaces keep black text in both themes. One signature colour per brand; at most two supporting colours per
screen.

## Type

| Role | Free font (sheet) | Paid original | Size at 1920 | Notes |
|---|---|---|---|---|
| Headlines | Bricolage Grotesque 800 | ABC Favorit, Druk Wide (for shouting) | 72–140px | **Sentence case**, tracking −.035em; highlighter blocks on key words |
| Body | DM Sans 400–500 | ABC Favorit | 18px | |
| Labels, stickers, prices | Space Mono 700 | GT America Mono | 13px caps | A sans with a mono: allowed. Never a serif |

Alternatives: Lexend + Space Mono, Syne + DM Mono, Archivo Black + Archivo. Phone: headlines 44–56px.

## Layout and placement

- **Centred hero** (Gumroad, neobrutalism.dev): a big sentence-case headline with one or two words highlighted, a line
  of copy, one or two buttons; stars, coins or stickers scattered around it.
- **Cards in a grid** with 24–32px gaps: outlined boxes with a 4px shadow; feature cards with an icon in its own
  outlined square; a coloured header area for media.
- **Section titles** smaller than you'd expect (40–56px), often with a highlighter word and a small icon beside them.
- **Bands**: a marquee strip or a full-width coloured band to change section; a pale tint or grid paper behind a block.
- **Flat, black-outlined illustrations** with one signature colour.
- Tilt is decoration: stickers and the odd card at ±2–4°; reading text never tilts.

## Components

- **Radius 8px, outlines 2px, shadows 4px** (3px on a phone), black, no blur.
- **Buttons** in the signature colour; they lift 2px on hover (the shadow grows) and press into the shadow on click.
- **Inputs**: outlined white boxes, mono labels above; the error state turns the outline the signal red with a plain
  sentence under it.
- **Stickers**: tilted mono pills; **stars**: eight- or ten-point shapes in a supporting colour.
- **Notices**: outlined in the signal red.

## Imagery

Flat illustrations with black outlines; product photos cut out and set on a colour block with an outline; screenshots
in outlined frames. No soft shadows, no gradients.

## Motion

Physical and quick: buttons lift and press, cards pop in with a small overshoot, stickers wiggle on hover, marquees
run. Reduced motion: no wiggle or marquee.

## Phone

Blocks stack; headlines stay big; shadows drop to 3px; the menu opens as a full-screen sheet in the signature colour.

## In the sheet

Show Home, a listing, a detail, a form with its error state (check the red still stands out against the decoration),
and a 404 with a joke.
