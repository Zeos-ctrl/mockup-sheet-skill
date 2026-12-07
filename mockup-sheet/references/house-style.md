# House style

The user's standing preferences. They hold in every theme; the theme (colours, fonts, layout, use cases) comes from
`references/themes/`. A project's own references and requests win where they differ. Add to this file when the user
settles something that applies everywhere, and to a theme's guide when it only applies there.

## Themes

Start every sheet from a theme: **Editorial** (the default), **Swiss** or **Neobrutalism**. See `themes/README.md` for how to
choose, and copy `assets/themes/<name>.css` over the sheet's `app.css`. Say in DESIGN.md which theme you started from
and what you changed.

## Words

- **Plain, to-the-point English.** Every note says what the screen shows, then what to do. No system jargon
  ("p 0.86" becomes "86% sure"; "ingest" becomes "picked up").
- **Minimal.** Every element has to earn its place; if its meaning needs explaining, rename or cut it.
- Real copy, never lorem ipsum. Explanations are short labelled paragraphs ("What happened", "What to do"), not bullet
  soup.

## Colour

- **One signal colour, only for "this needs you"** (each theme names its own). When nothing needs the user, nothing
  is in that colour; low stock, being busy or being new don't count.
- **Text on the signal colour is white in both themes.** Deepen the night theme's signal until white reads on it,
  rather than switching to dark text.
- **Banners and notices are outlined**: a signal-coloured border all the way round, a clear background, text in the
  signal colour. Never a coloured side stripe.
- **Glow on what needs the user** (optional, worth offering): a gradient with a slowly drifting bright core, deeper
  corners, a light rim and a soft halo; calmer at night; an on/off switch in the sheet's top bar.

## Type

- **Two voices at most, and never a serif with a mono.** A sans plus a serif (Editorial), one sans in several weights
  (Swiss), or a sans plus a mono (Neobrutalism's labels).
- Free fonts in the sheet (Google Fonts); name the paid original they stand in for and suggest self-hosting.
- Tabular figures wherever numbers line up.

## Shape and controls

- **One corner radius per theme** for everything: tiles, cards, buttons, inputs, segmented controls.
- **Styled form controls** (custom checkboxes, segmented choices, inputs that match the theme), never browser defaults.
- Unavailable options are struck through, not hidden, so people can see why.

## Motion

- **No animation libraries**: CSS animations and transitions, one IntersectionObserver, requestAnimationFrame where
  something must follow the scroll or count up. Keep it cheap: `content-visibility` on off-screen frames, `contain` on
  tiles, no `backdrop-filter` blur on big areas.
- **Entrance motion replays** each time something comes back into view.
- **Reduced motion shows everything at once** (and turns off smooth scrolling).
- Every animation gets a playable bench in the motion lab.

## Phone

- **iPhone-sized with real safe areas** (Dynamic Island, home indicator), beside its desktop page at the same height.
- The same markup with phone rules; long detail stays on desktop.

## The sheet

- **Show the pages first.** Order the groups so the site's or app's pages come before System and the component
  gallery, and keep the gallery to the few components worth building from.
- **Product images**: generate them in CSS in the reference's photographic style rather than leaving grey boxes. For
  atmosphere photos, use free placeholders (CC0 / CC BY-SA, credited), keep them out of git, and fall back to a grey
  panel when they're missing.
- **Keep images out of git**: GIFs for a README are dragged into GitHub and linked (see `pitfalls.md`).

## Working with references

- **A strong reference's layout wins over the theme.** For a site modelled on a specific site, follow its section
  order, type scale, colours and scroll effects closely; keep only the house rules that don't fight it (one signal
  colour, outlined notices, real copy).
- The user often sends images (a dashboard screenshot, a GIF of a network map, a phone mock-up, a radial chart) and
  asks for the look of one part. Take the specific idea (the chart layout, the node style, the wheel), not the whole
  look, and say in the notes which reference each part came from.
