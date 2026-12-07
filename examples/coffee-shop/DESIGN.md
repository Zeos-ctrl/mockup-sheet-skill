# Rest Days: design sheet

An example made with the [`mockup-sheet`](../../mockup-sheet/SKILL.md) skill: the website for a made-up specialty
roaster with three cafés, built to look, read and scroll like [White Coffee](https://white-coffee.com/).

> **Open the live sheet:** clone the repo, run `./fetch-photos.sh` (optional), and open [`screens.html`](screens.html)
> in a browser. It works from the file system: scroll inside any frame to feel the motion, switch day and night, or
> view a frame at actual size. No images are committed; `record-tour.mjs` makes a GIF of it (see the end of this page).

## The idea

Freshly roasted coffee needs about a week to rest before it tastes right, then it's at its best for about two weeks.
**Rest Days makes that the brand**: nothing is sold until it has rested, and every coffee shows the day it's on. The
name, the headline (“Roasted, then rested”) and even the 404 (“Still resting”) come from the same idea.

The look is White Coffee's, close to as-is: charcoal and white sections in turn, a small serif line over a huge bold
uppercase title, black-and-white photography, packshots on grey paper, and a slow, smooth scroll.

## Reference: White Coffee

Read from the site's own HTML, CSS and JavaScript, and from screenshots taken while scrolling it.

| | What White Coffee does | What Rest Days does |
|---|---|---|
| Colour | `#2d2c2c` charcoal and white sections in turn, black type, sand `#e2deca` on the 404 | The same four, plus one orange used only for “your order is ready” |
| Type | Suisse Intl (bold uppercase titles, small sans copy) with PP Editorial New (serif surtitles, italic playlist). No mono | Inter Tight and Instrument Serif in the same roles. No mono |
| Headings | “We are White” in the serif over COFFEE ROASTED IN PARIS, centred | “We are Rest Days” over ROASTED, THEN RESTED |
| Products | Cartons on a grey seamless backdrop with a window of light; name in bold caps, price right, notes under | Packshots generated in CSS the same way, plus the day each coffee is on |
| Photos | Black and white, in a loose collage | Placeholder photos (below), shown in black and white |
| Shops | Rows: bold name, serif address, “find out more” with a circled + | The same, with how long you'd wait right now |
| Playlist | Track names drifting sideways in a big serif italic | The same |
| Footer | Three outlined boxes (newsletter, jobs, “take your time”), then the wordmark | The same, with “Skip the queue” going to Order ahead |
| Scroll | [Lenis](https://github.com/darkroomengineering/lenis) smooth scrolling, images scaling down into frame, text fading up, parallax | All four, in about 60 lines of plain JavaScript (`components/motion.js`) |
| 404 | Sand, bold 404 PAGE NOT FOUND, one button | Sand, STILL RESTING, one button, and a rest bar on day 3 |

## Pages

Each page is a 1920×1080 desktop frame you can scroll, with the same markup on a phone beside it.

### Home
**One long page in White Coffee's order**: charcoal hero, a tall photo, the range on white, a charcoal collage, the
cafés, the playlist, the footer.

### Shop
**The whole shelf, laid out like White's range.** Name and price on one line, the notes, the day it's on. A resting
coffee says when it will be ready.

### Coffee
**The carton stays still while the facts scroll past it.** Shipping is promised in rest days (“arrives on day 14, still
at its best”); the brew recipe is four big numbers.

### Stores
**Three cafés, each a different room**: a big photo that settles in, alternating sides, with the wait right now.

### Order ahead and Order ready
**Pick, pay, walk in.** You choose a pickup time, so it's made four minutes before you arrive. When it's ready, the card
turns orange and glows: White uses no colour at all, so it can only mean one thing.

### States and phone-only screens

Empty bag and the 404 both follow White’s 404: sand, one bold title, one button. On a phone, Menu opens a full-screen charcoal sheet with today’s hours.

## Tokens

| Token | Day | Night | Use |
|---|---|---|---|
| `--paper` | `#ffffff` | `#181717` | Light sections |
| `--ink` | `#141313` | `#efece7` | Type, filled buttons |
| `--dark` | `#2d2c2c` | `#0e0d0d` | Charcoal sections (White's own value) |
| `--sand` | `#e2deca` | `#2a2824` | 404, empty bag, input wells (White's own value) |
| `--rule` | `rgba(0,0,0,.25)` | `rgba(255,255,255,.22)` | Hairlines (White's own value) |
| `--signal` | `#e2560f` | `#c2440a` | Order ready, only. White text on it in both themes |

No corner radius anywhere, as on the reference. Packshot backdrops keep their own greys in both themes, as a photo
would.

**Type.** Free fonts stand in for the paid originals; self-host whichever you choose for production.

| Role | Sheet | Original |
|---|---|---|
| Titles, product names, buttons, labels | Inter Tight 400–700 (titles bold uppercase) | Suisse Intl |
| Surtitles, addresses, playlist, small human lines | Instrument Serif | PP Editorial New |

## Components

Each is one `components/<name>.js` (template function, props and states in a header comment) with its `.css`. The
sheet shows the pages first; only the six components worth building from are in its gallery.

| Component | Files | What it is |
|---|---|---|
| `title(sur, lines, opts)` | `title.*` | Serif line over bold uppercase lines that rise in |
| `pack(c)` | `pack.*` | A generated packshot: carton, window of light, floor shadow, the rest bar printed on the box |
| `photo(name, opts)` | `photo.*` | A black-and-white photo; grey panel when the file isn't there |
| `product(c)`, `productRow` | `product.*` | A coffee: packshot, name and price, notes, the day it's on |
| `restbar(day, {big})` | `restbar.*` | 30 hairlines, one per day since roasting |
| `nav(active, bag, tone)`, `menuSheet` | `nav.*` | Header with the serif wordmark; the phone's full-screen menu |
| `homeHero`, `homeRange`, `homeSlow`, `storeRows`, `homeStores`, `marquee`, `homePlaylist`, `footer` | `home.*` | The Home sections |
| `detail(c)` | `detail.*` | The product page |
| `storeFeature(s, i)`, `busy(n)` | `stores.*` | A café on the Stores page |
| `menuRow`, `menuCols`, `orderSum` | `order.*` | Order ahead |
| `orderStatus(o, state)`, `receipt(o)` | `status.*` | Making / ready; ready glows |
| `notice(text, action)` | `notice.*` | Thin outlined orange bar above the nav while an order waits |
| `emptyState(...)` | `empty.*` | Empty bag and 404, after White's 404 |
| `seg(...)` | `seg.*` | Boxed choices and underlined filter links |
| `reveal`, `smooth`, `smoothTo`, `parallax` | `motion.*` | The scroll motion |

## Motion

All CSS plus one small script; no libraries. Reduced motion shows everything at once and turns smooth scrolling off.

- **Smooth scroll**: the wheel sets a target and the page eases toward it (a lerp of 0.09 per frame), like Lenis.
- **Titles**: each line slides up out of a mask over 1.2 s, 90 ms after the one before.
- **Images**: start at 118% and settle into their frame over 1.9 s as they scroll into view.
- **Text**: fades and rises 40 px.
- **Collage**: each photo moves at its own speed as you scroll (parallax).
- **Playlist**: three lines drift sideways, alternate ways; **cafés**: the photo strip drags sideways.
- **Order ready**: the card crossfades to orange; a bright core drifts across it, one loop every 10 s.

Everything replays each time it comes back into view.

## Photos

The photos are placeholders for the sheet and its GIF, and are **not committed** (`photos/` is in
`.gitignore`). `fetch-photos.sh` downloads them; without them the sheet shows grey panels. The packshots are generated,
so they need nothing.

- “Barista Pourover” and “Barista Latte” by Burst, CC0 (StockSnap)
- “Business Establishments” by Jazmin Quaynor, CC0 (StockSnap)
- “Rustic Barista Specialty Coffee Korat” by Takeaway, CC BY-SA 4.0 (Wikimedia Commons)
- “Breeze Cafe Interior” by MiriamPschtto, CC BY-SA 3.0 (Wikimedia Commons)
- “Black Ivory coffee beans” by Blake Dinkin, CC BY-SA 4.0 (Wikimedia Commons)

## Checks and the GIF

```sh
# interactions, motion and colour rules (14 checks)
sh ../../mockup-sheet/scripts/run-chromium.sh screens.html node check-sheet.mjs

# a GIF of the whole sheet: record timed frames, then encode (under 10 MB, so it can be dragged into GitHub)
sh ../../mockup-sheet/scripts/run-chromium.sh screens.html node record-tour.mjs /tmp/tour
ffmpeg -f concat -safe 0 -i /tmp/tour/list.txt -vf "fps=10,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle" sheet-tour.gif
```

The checks cover: every screen renders, pages come before components, no mono font, orange only on the ready card
and notice, smooth scroll eases, parallax layers move at different speeds, titles and packshots reveal, and the menu
counter, choices, full pickup slots and the ready bench work.

## Open questions

- Real packshots or the generated ones? The generated carton keeps the printed day true; photos would need the label
  printed on demand.
- Should a resting coffee be sold at all, or only shown? It's pre-order only here.
- The orange is the one departure from White's black and white. Keep it, or use a filled charcoal card instead?
