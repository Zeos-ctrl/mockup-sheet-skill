# Themes

A theme is a starting style: colours, fonts, type scale, layout, components, imagery and motion, with the projects it
suits. Pick one before building the system (step 3 of SKILL.md), copy its CSS from `assets/themes/<name>.css` over the
sheet's `app.css`, and follow its guide. A project's references and the user's requests still win where they differ;
say in DESIGN.md which theme you started from and what changed.

| Theme | Feels like | Use it for | Guide · tokens |
|---|---|---|---|
| **Editorial** (default) | A magazine: serif headlines at regular weight, italic names, small sans caps for metadata, warm paper, long pages. A *brand* form with bold caps titles (White Coffee) | Magazines, journals, blogs, long reads, brands with a story (cafés, fashion, hotels), photographers | [editorial.md](editorial.md) · `assets/themes/editorial.css` |
| **Swiss** | Light grey, a 12-column grid you can see, one sans at regular and medium weight, flush left, huge cropped words, one red used once | Studios, architects, design schools, exhibitions, premium products, precise tech and SaaS, documentation | [swiss.md](swiss.md) · `assets/themes/swiss.css` |
| **Bento** | A control room: rounded tiles on a dark ground, big light numbers, mono labels | Dashboards, admin tools, analytics, app UIs, account areas, feature grids | [bento.md](bento.md) · `assets/themes/bento.css` |
| **Neobrutalism** | A pale page, 2px black outlines, 4px hard shadows, one signature colour, sentence-case headlines with highlighted words, things that lift and press. A *raw brutalism* form on request | Creator tools, indie products, launches, events and fairs, newsletters, young brands | [neobrutalism.md](neobrutalism.md) · `assets/themes/neobrutalism.css` |

**Evidence.** Each theme is based on real sites (mostly Awwwards' curated collections), read from their CSS and
screenshotted; sources and measured values are in [research.md](research.md). Add to it when a theme changes.

**Choosing.** Read the product, not the request's adjectives. If people come to *read or be persuaded*, start with
Editorial; if they come to *understand an offer or a company*, Swiss; if they come to *do work or check status*, Bento;
if the product has to *be noticed and remembered* (a launch, an event, a young brand), Neobrutalism.
A site and an app that share one brand can use two themes over one set of brand colours: e.g. an Editorial marketing
site and a Bento account area. If nothing points anywhere, use Editorial and say so.

**What every theme shares** (from `house-style.md`): plain English, one signal colour that only means "this needs
you", outlined notices, white text on the signal, one corner radius per theme, styled form controls, no animation
libraries, reduced motion shows everything at once, and never a serif with a mono.

**Shared token names**, so components move between themes unchanged:

| Token | Meaning |
|---|---|
| `--paper` | Page ground |
| `--wash` | Image wells, inputs, quiet panels |
| `--card` | Raised tiles and cards |
| `--ink` | Type and primary buttons |
| `--muted` | Secondary text |
| `--rule` | 1px lines |
| `--dark`, `--on-dark` | An inverted section and its type |
| `--accent` | The theme's brand or structural colour (may equal `--ink`) |
| `--signal`, `--on-signal` | "Needs you", and the text on it |
| `--display`, `--body`, `--label` | Headline, body and label fonts |
| `--r` | The one corner radius |
| `--m` | Page margin |

Tilda's guide to web design styles (tilda.education/en/web-design-styles) describes five more worth adding as themes
later: Minimalism, Constructivism, Hand-drawn, Retro and Flat.
