# Swiss

The International Typographic Style on the web, as practised now: a light grey or white page, a 12-column grid you
can *see*, one sans-serif at regular and medium weights, everything flush left, huge words cropped at the edge, big
statement paragraphs, tiny metadata, black squares, colour only in photographs and one red used once. Studied from
Obys's Grids and DES, the XV Bienal, Arte Charpentier, Experimental Jetset and Vitsœ (see `research.md`).

## Use it for

Studios, architects and engineers, design schools and courses, exhibitions and biennials, furniture and premium
products, tech and SaaS that want to look precise, documentation, annual reports.

**Not for** warm or handmade brands (Editorial), loud launches (Neobrutalism). For apps and dashboards there is no theme yet; Swiss is the closest start.

## Colour

| Token | Day | Night | Use |
|---|---|---|---|
| `--paper` | `#f0f0ee` (light grey) | `#111111` | Ground. Pure white for a stricter, print-like page (Jetset) |
| `--card` | `#ffffff` | `#181818` | White panels and documents on the grey |
| `--ink` | `#000000` | `#f0f0ee` | Type, rules, squares, filled buttons |
| `--muted` | `#6b6b6b` | `#8e8e8a` | Metadata |
| `--rule` | `#000000` | `#f0f0ee` | Rules are solid, 1px |
| `--guide` | `rgba(0,0,0,.09)` | `rgba(255,255,255,.08)` | The visible column rules |
| `--accent` = `--signal` | `#d72000` | `#e0301a` | Used **once** per page, and for "needs you" |

## Type

One family. Weights 400 and 500; bold is rare. No serif; a mono for navigation or metadata is allowed (Jetset sets
its menus in Courier), never with a serif.

| Role | Free font (sheet) | Paid original | Size at 1920 | Notes |
|---|---|---|---|---|
| Display | Inter 500 | Helvetica Now, Neue Haas Grotesk | 120–260px | Tracking −.055em; may be cropped by the edge of the screen |
| Statement | Inter 400 | same | 28–32px, line-height 1.22 | Paragraph-sized statements instead of headings (DES, Vitsœ) |
| Heading | Inter 500 | same | 32px | |
| Body | Inter 400 | same | 18px, max 62 characters a line | Ragged right |
| Metadata | Inter 400 | same | 12px | Built with slashes: "2026 / 6h / Season 02"; tabular figures |

Alternatives: Hanken Grotesk, Instrument Sans, Archivo. Phone: display 56–72px, statements 22px.

## Layout and placement

- **A 12-column grid, 20px gutters, 40px margins, drawn on the page** as hairline column rules (`.guides`). Every
  edge sits on a column line.
- **Flush left, never centred.** A label or number in columns 1–2, the heading in 3–6, the text in 7–12.
- **Huge words** across the full width, cropped by the edge or running off the frame; one black square next to them.
- **Statements**: a 30px paragraph across columns 1–8 instead of a headline and a paragraph.
- **Modular cells**: a grid of square cells alternating a single word and an image (Jetset).
- **Short stacked sentences** for a hero: "Invoices. Reminders. Payments."
- **Top bar**: tiny 12px text in a row (wordmark, sections, metadata, one action), with a rule under it.
- **Lists as tables**: rows with rules, aligned columns, a price or number right-aligned.

## Components

- **Radius 0.** Buttons are black rectangles with → (44px); secondary actions are underlined links.
- **Documents and products** as precise drawings on white (an invoice, a spec sheet), black rules.
- **Squares** as bullets, logos and section marks.
- **Notices**: outlined in the red.

## Imagery

Colour photography, realistic, cropped to exact cells; black-and-white diagrams; nothing decorative. Colour appears
in the photos and once in the red.

## Motion

Exact and quiet: rules draw in from the left, blocks fade up 8px, numbers count once, words slide in a few pixels.
No parallax, no smooth scrolling. Reduced motion: none.

## Phone

Four columns, guides still visible; huge words break letter by letter if they must; labels move above headings;
tables keep their first and last columns.

## In the sheet

Turn on the guides in System and on every page. Show Home, a product or service page, an index or archive (a table),
pricing or an order form, and the 404.
