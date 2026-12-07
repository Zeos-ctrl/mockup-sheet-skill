# Pitfalls

Traps hit while building a real sheet, and the fix for each.

## Rendering

- **A reset outranks your components.** `.root button{background:none}` (specificity 0,1,1) beats `.btn{background:…}`
  (0,1,0), so styled buttons render invisible (text the same colour as the page). Write resets as
  `.root :where(button,input,textarea){…}`.
- **`mask` / `clip-path` clip the element's own `filter: drop-shadow`.** Put the shadow on a wrapper element.
- **Data URIs inside `style="…"`.** An SVG data URI in an inline style must not contain raw `"`. Use `&quot;` around
  the URL in HTML (and convert back to `"` before assigning through `el.style.cssText`). Inside the SVG, encode `#` as
  `%23` and `%` as `%25` (e.g. `width='100%25'`).
- **Custom properties in `calc()` with `em`** resolve against the element where they are *used*, not where they are set.
- **`clip-path: polygon()` morphs** only interpolate between polygons with the same number of points. Describe flat,
  folded and ball shapes all with, say, 12 points.
- **`transform` vs individual properties.** An element animated with `transform` can still be moved with `translate`,
  `scale` and `rotate` (separate properties) without the two fighting.
- **`crispEdges` on rotated SVG** (barcodes, lines) breaks up thin bars; switch to `shape-rendering:auto` when tilted.
- **Escaping in generated JS.** When a Python raw string writes JS, `\\'` becomes a literal `\\'` in the file and ends
  the JS string early. Parse-check after generating: `for f in design/*.js design/*/*.js; do node --check "$f"; done`.

- **`height:100%` plus padding** on a frame's root overflows it unless `box-sizing:border-box`; the bottom of the nav
  gets clipped by exactly the padding.
- **A scrolling wrapper clips vertically too.** `overflow-x:auto` on the frame wrapper also clips anything above or
  below it (a phone bezel drawn with `box-shadow`, a frame's outline). Pad the wrapper's content.
- **Class names collide with sheet styles.** The sheet's own `.sw` (swatches) and `.src` (mono source line) restyled
  new components that reused those names. Prefix new components or grep before naming.
- **The sheet's frame title rule must not reach into frames.** It was `.shot h2{font:…}` (0,1,1), which beat every
  component heading class (0,1,0), so section titles rendered at 22px in the serif. Now `.shot>h2`; if you write sheet
  chrome rules, use the child combinator so they stop at the frame.
- **`letter-spacing` in `em` is inherited as a fixed length.** A 300px headline with `-.05em` passes −15px to a
  sticker inside it, squashing its text to nothing. Give small things set inside big type their own `letter-spacing`.
- **Don't name a size class `m`.** `.m` is the phone scope, so `.m .x` phone rules also hit a desktop element inside a
  `size: 'm'` component. Use `md`.
- **Inline custom properties beat stylesheet ones.** A phone rule `--cols:2` loses to `style="--cols:6"` on the shared
  markup; mark the phone override `!important`.
- **rAF timestamps can be earlier than `performance.now()`** taken when the animation started, so progress goes
  negative on the first frame. A count-up then renders "-1" (or a missing glyph) and throws, killing the loop. Clamp:
  `Math.max(now - t0, 0)`.
- **Charts sized to their tile** must be measured once the tile is laid out; with `content-visibility:auto` that means
  on first view (IntersectionObserver), not at page load.

## Headless capture

- **Generated frames don't scroll to `#anchor` URLs**: the page builds them after load. Use CDP (`scripts/shot.mjs`),
  which calls `scrollIntoView` itself.
- **`Page.captureScreenshot` clip uses page coordinates**: add `scrollX`/`scrollY` to `getBoundingClientRect()`.
- **`--virtual-time-budget` can freeze CSS animations** when the page runs a continuous `requestAnimationFrame` loop; a
  screenshot then shows an animation stuck at frame 1. Check real behaviour over CDP in real time (read
  `getComputedStyle(el).transform` mid-animation) before "fixing" CSS that is actually fine.
- **Killing headless Chromium**: `pkill -f` with a pattern can match your own shell. Use the profile directory as the
  match, or the PID that `run-chromium.sh` records, and wait for it before deleting the profile.
- **`content-visibility:auto` changes the page height as frames come into view**, so a clip measured before the wait
  is wrong after it. Scroll, wait, measure again, then capture (`shot()` does this).
- **Headless frame timing can't show jank.** Scrolling a heavy sheet measured a smooth 16.6 ms either way; ask the
  user to judge smoothness on their machine, and cut render cost on principle (see the house style's Motion section).
- **A check that samples an animation once can be fooled** (two different values that happen to draw the same number
  of dots). Sample a sequence and look for change, then for the final value.
- **Very tall single screenshots** are slow and hard to read. Screenshot frames individually and stitch with PIL if
  you need a row for comparison.

- **Sites with smooth-scroll libraries (Lenis, Locomotive) don't scroll the document**: `scrollTo` and
  `scrollHeight` stay at one screen. Screenshot a reference like that by sending `Input.dispatchMouseEvent` with
  `type: 'mouseWheel'` and waiting between shots.
- **Recording a GIF of a frame**: screenshot the frame's clip in a loop with timestamps, write an ffmpeg concat list with
  each frame's real duration, then encode with one global palette (`palettegen=max_colors=128`, `paletteuse=dither=bayer`).
  Without dithering, soft gradients band; per-frame palettes double the file size.
- **Keep GIFs and screenshots out of git.** Drag the GIF into a README or issue on github.com and commit only the
  `user-attachments` link it gives you (10 MB limit for images; about 800 px wide, 10 fps and 96 colours fits a 25 s tour).
- **Playwright's browser install can hang while unzipping on new Node versions.** The zip in the temp folder is
  complete; unzip it into `~/.cache/ms-playwright/<name>/` yourself and point `BROWSER` at the binary.

## Process

- **A summary is not the source.** Page-summary tools paraphrase; fonts and colour values come from the raw CSS.
- **A new component file that isn't in `screens.html`** fails as `ReferenceError: x is not defined` in the console, and
  CSS without a `<link>` renders the component unstyled. Two files declaring the same top-level `const` fail with
  `Identifier 'x' has already been declared`. Read the console (`Runtime.evaluate` or a headless run) when a sheet
  renders blank.
- **Search-and-replace edits in long files**: when replacing a block between two anchors, make sure the end anchor is
  the *next section marker*, not the next occurrence of a common token — otherwise you delete everything in between.
  Assert every anchor exists and write the file only after all edits succeed.
- **Over-strict safety asserts** can match unrelated code (`'.wait'` matched `p.wait`). Match the exact construct.
