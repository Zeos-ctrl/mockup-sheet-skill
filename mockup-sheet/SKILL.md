---
name: mockup-sheet
description: >-
  Turn a product idea plus reference websites into a full UI design sheet: a DESIGN.md, shared tokens CSS, one file per UI component (template + CSS), and a screens.html that composes them into every page of the website and/or app as working mock-ups in phone and desktop frames, with day/night themes, a playable motion lab, and headless-browser checks. Use this whenever someone wants mock-ups, a design sheet, a style guide or design system drawn from sites they like ("decompose these sites into a style", "make it look like X", "render each page as an example", "a site and an app that share one style"), wants to explore or iterate on screens before building, or asks to test animations and interactions in a mock-up, even if they never say "design sheet".
---

# Mock-up sheet

Builds a design sheet the user can open from the file system and react to: every screen drawn as a real HTML mock-up,
each with a short note on why it looks that way. The sheet is the conversation; expect many rounds of "change this",
and make each round cheap.

Deliverables, in a `design/` folder (or wherever the user keeps design work — look for an existing sheet first and
match its format):

| File | What it is |
|---|---|
| `DESIGN.md` | The concept, what was taken from each reference, tokens, type, layout, components (with their files), states, motion, open questions |
| `<name>.css` | Tokens for light and dark, the root class, resets and shared primitives (`.btn`, type utilities). No component styles |
| `components/<name>.js` + `.css` | One UI component each: a template function, its props and states in a header comment, its own CSS (phone rules under `.m` included), and a `demo()` gallery entry |
| `screens/<group>.js` | One file per screen group (`system.js`, `site.js`, `app.js`…): only `add()` calls composing components |
| `lab/<name>.js` | One motion-lab bench each (`BENCH[name]`, `WIRE[name]`) |
| `data.js` | Shared sample data |
| `sheet.js`, `sheet.css` | The sheet engine and chrome (frames, top bar, render, theme, `fitFrames()`). Copied as-is, rarely edited |
| `screens.html` | Only the index: `<link>` and `<script src>` tags in load order. Never write markup or code into it |
| `check-*.sh` / `.mjs` | Scripts that prove the non-trivial bits work (interactions, generated graphics) |

Why split: a single-file sheet grows past ten thousand lines and has to be picked apart again when it is built for
real. With one file per component, each `components/<name>.js` + `.css` pair maps straight onto a production component
(props in, markup out), and edits touch one small file.

Start from `assets/sheet/`: copy the whole folder into the project's `design/` and rename `app.css` to the project's
name (update its `<link>` in `screens.html`). It already has the frame system (each page as a 1920×1080 desktop frame
with its phone version beside it), theme switch, jump menu, actual-size toggle, component gallery and motion-lab bench
system, with one example of each file type.

The files are classic scripts, not ES modules, because modules are blocked when a page is opened from `file://`. They
share top-level `const`s in load order: `sheet.js`, `data.js`, `components/*`, `lab/*`, `screens/*`. Each new file
needs a tag in `screens.html` (and each component's CSS a `<link>`); a missing one shows up as a `ReferenceError` in
the console or an unstyled component.

Paths to `scripts/` and `assets/` in this file are relative to this skill's own folder; scripts need Python 3 with Pillow, Node 22+, and Chromium or Chrome.

**Read `references/house-style.md` first.** It is the user's standing style in every theme: the signal colour,
notices, type rules, radius, motion, wording and phone. Then pick a **theme** from `references/themes/` (Editorial,
the default; Swiss; Bento; or Neobrutalism) and read its guide: colours, fonts, type scale, layout, components, imagery, motion and
the projects it suits. The references and the user's requests for this project win where they differ; anything new
they settle goes back into the house style (if it applies everywhere) or the theme's guide.

## 1. Understand the idea before the look

Work out what the product is *saying* before choosing fonts. A design sheet is strongest when the visual system carries
the concept: in the project this skill came from (a shop selling commute poems as a critique of work), the design
became "two voices" (mono uppercase for the shop, serif for the person), a receipt as the product image, prices
computed from words, and receipts that age. Ask only what you can't infer; otherwise state your reading of the
concept in a sentence and build.

If the user has an earlier design sheet in another folder, read it first and copy its conventions (tokens, naming,
notes): consistency across their projects matters more than your preferences. If that sheet is a single big
`screens.html`, keep its look but use the split file layout above, and offer to split the old one too (move each
building-block function and its CSS rules into `components/`, each group's `add()` calls into `screens/`).

## 2. Decompose the references from their real code

Summaries of a page (WebFetch and similar) lose exactly what you need: fonts, colour values, sizes, grids. Fetch the
raw HTML and CSS instead:

```bash
python3 scripts/extract_style.py https://example.com https://other.example
```

It prints, per site: title, fonts (`font-family` and `@font-face`), colours by frequency, font sizes, letter-spacing,
text-transform, grid templates, CSS custom properties, and visible text. Read the markup of a key component (a product
tile, the nav) for structure. For image references (a photo whose backdrop or texture the user likes), download the
image, look at it, and sample it:

```bash
python3 scripts/sample_image.py ref.jpg            # mean colour and noise per region, plus a zoomed crop
```

Write down, per reference: type, colour, layout and grid, components, motion, and tone of copy. Then decide what to take
from each and say why. A table "idea → where it shows up" in DESIGN.md keeps the concept honest.

## 3. Build the system

- **Start from a theme.** Choose it from what people come to do (read or be persuaded → Editorial; understand an
  offer → Swiss; do work or check status → Bento; be noticed → Neobrutalism; see `references/themes/README.md`), say which in one line, and copy
  `assets/themes/<name>.css` over the sheet's `app.css` (the template ships with Editorial). Swap the fonts `<link>`
  in `screens.html` for the one named at the top of that file. Then adjust tokens to the references.
- **Tokens first**, on `:root`, redefined for dark under `@media (prefers-color-scheme: dark)` guarded by
  `:root:not([data-theme="light"])` and again under `:root[data-theme="dark"]`, so the sheet's theme switch works.
- **One root class** (e.g. `.soul`) that sets font, colour and background for a frame, so frames don't inherit sheet
  styles.
- **Reset buttons with `:where()`** (`.root :where(button,input){…}`) — a plain `.root button` reset outranks `.btn`
  and silently makes every styled button invisible.
- **One component, one pair of files.** `components/tile.js` holds the template function(s) and a header comment
  listing props and states; `components/tile.css` holds every rule for it, scoped under its class, including its phone
  rules under `.m`. A component may use other components (`screen()` uses `nav()`); it must not reach into another
  component's CSS.
- **Components sized in `em`** where one component appears at many sizes (a thumbnail and a hero): set `font-size` on
  the component and everything scales.
- Free fonts that match the references (Google Fonts) in the sheet; note any paid original and suggest self-hosting
  for production (privacy and image export both need it).

## 4. Build the sheet

In `screens/<group>.js`, each screen is one call:

```js
add(group, id, title, note, html, kind)   // kind: 'win' (desktop + phone, default) | 'ph' (phone only) | 'long' (phone, full height) | 'raw' (no frame)
```

Each frame shows the file that drew it under its title (taken from the calling script), so a developer can go from a
frame to its code.

and each component shows itself in the Components group, every variant labelled with the call that draws it:

```js
demo('tile', 'Tile and grid', note, [['tile(ITEMS[0])', tile(ITEMS[0])], ['grid(ITEMS)', grid(ITEMS)]]);
```

**Frames are drawn at real size and scaled.** A `win` page is laid out at 1920×1080 (a full HD screen) and scaled down
to fit the sheet, so what the user sees is what a real screen gets, and building the UI is just dropping the scale.
The **phone version sits beside it at the same height**: an iPhone-sized 393×852 screen with the status bar either side
of the Dynamic Island, a home indicator, and a bezel. On a narrow window the phone drops below. The top bar's *actual
size* button shows frames 1:1. `fitFrames()` sets `--fw`, `--s` and `--ps`; don't hard-code frame sizes elsewhere.

- **The phone is the same markup with phone rules**, scoped under `.m` in the app stylesheet: one column, stat tiles
  two across, tables trimmed to their key columns, charts redrawn at phone width, desktop-only extras hidden. One
  `add()` gives both, so they never drift apart. Use `ph` only for screens that exist only on the phone.
- **Safe areas:** nothing in the top 59px (status bar and island) or the bottom 34px (home indicator). Floating
  controls sit above the home indicator, and scrolling pages get bottom padding so nothing hides under them.
- **Fill the frame.** At 1920×1080 short pages look empty; give them a summary column or analysis rather than
  leaving the bottom blank (see the house style). Measure it: share of each page body below the lowest content.

- Screens only compose components (`nav()`, `card()`, `receipt()`…) over the sample data in `data.js`, so a change
  to a component updates every frame. When a screen needs markup that isn't a component yet, make it a component
  first (new file pair, `demo()`, tags in `screens.html`), then use it. Inline `style=""` in a screen is for one-off
  layout only, never for look.
- A component's `demo()` shows all its states and sizes, so the gallery is the spec a developer builds from.
- Product behaviour (a mode button that cycles, a collapsing sidebar, dictation) lives in its component's file as a
  delegated `document.addEventListener('click', …)`, so it works in every frame and ports straight to an event handler.
  For anything that must run on the rendered frames, use `afterRender(fn)`; to tweak specific screens before they
  render (a layout class on some ids), use `beforeRender(S => …)`. Keep those per-screen tweaks in `screens/variants.js`.
- **The note matters as much as the frame.** One short paragraph: what the screen is for, the decision it shows, and
  why. Plain English, no jargon; bold the one idea to notice.
- Groups in order: System (palette, type, the key component at several sizes, state strips), Motion lab, then each
  surface's pages (each one a desktop + phone pair), then phone-only screens (navigation, sheets).
- Draw states, not just happy paths: empty, loading, error, full, offline, first run, 404, coming soon.
- Write real copy. Instructions on screen are plain English sentences ("Press and hold the button. It takes about 30
  seconds. Let go to pause.") — users notice and object to jargon.
- Don't publish the user's private details in mock data (exact commute times, stations, real names).

### Motion lab

Every animation gets a playable bench with its own RESET, so the user can feel timing instead of reading about it.
Each bench is one file in `lab/`: `BENCH.name = () => bench(name, title, stage, controls, note)` and
`WIRE.name = benchEl => {…}`; reset re-renders and re-wires. The animation's CSS lives with the component it animates. Real interactions (hold, drag, drop) are built for real with pointer events here — the bench becomes the
reference implementation for production. Offer test speeds (1×/4×) for anything slow.

## 5. Verify by looking, every round

Render and look at the frames you changed before reporting. Don't trust the code to look right.

```bash
# screenshot specific frames (selectors, theme, optional press-and-hold first)
sh scripts/run-chromium.sh design/screens.html node scripts/shot.mjs \
  '[{"sel":"#home .fit","out":"/tmp/home.png"},{"sel":"#home .phone","out":"/tmp/home-phone.png","theme":"dark"},{"sel":"#home .pair","out":"/tmp/both.png"}]'
```

`BROWSER=/path/to/chrome` picks the browser (Playwright's `chrome-headless-shell` works well). Screenshots wait
`SHOT_WAIT` ms (default 1500) after scrolling, so load motion has finished, then measure again before capturing. The
launcher exits with the check's own status. Desktop and phone share markup, so checks that walk every frame should
scope to `.fit .win` (desktop) or `.phone .win` (phone) explicitly.

Then read the PNGs. For interactions, copy `scripts/cdp.mjs` next to the sheet and write a check script on it (start
from `scripts/check-template.mjs`):
real mouse events, then assertions on the DOM, printing PASS/FAIL. Keep it in the project and rerun it after every
change to that area.

For non-visual outputs, verify with the real consumer (e.g. decode a generated barcode with `zbarimg`).

## 6. Each round with the user

1. Make the change in the component's files, not per frame. Open only the files the change touches.
2. Render and look; fix what's off.
3. Update DESIGN.md (tokens, component table with file names, notes) so it never disagrees with the sheet.
4. Report briefly: what changed, what you checked, anything you couldn't check, and any decision you made on their
   behalf (with how to reverse it).

When something the user asks for has a catch (an accessibility loss, a privacy leak, a scannability limit), build it
and say so in one line, with the fallback you kept (e.g. keep a THROW AWAY button when adding drag-to-bin).

## Pitfalls seen in practice

Read `references/pitfalls.md` when something renders blank, half-animated, or invisible — it lists the specific
browser and headless-capture traps (data-URI quoting inside `style=""`, `mask` clipping `drop-shadow`, rAF loops
freezing `--virtual-time-budget`, viewport vs page coordinates in CDP clips, clip-path morph vertex counts, and more).
