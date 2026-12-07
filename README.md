# mockup-sheet

A Claude Code skill that turns a product idea plus reference websites into a full UI design sheet: `DESIGN.md`, shared tokens CSS, one file per UI component, and a `screens.html` that composes them into every page as desktop + phone mock-ups, day/night themes, a playable motion lab, and headless-browser checks.

See [`mockup-sheet/SKILL.md`](mockup-sheet/SKILL.md) for how it works.

## Themes

Every sheet starts from a theme: a starting point for colours, fonts, type scale, layout, components, imagery and
motion, with the kinds of project it suits. Claude picks one from what the product is for (or you name one), then
adapts it to your references.

| Theme | Starting point for | Guide | Tokens |
|---|---|---|---|
| **Editorial** (default) | Magazines, journals, long reads, brands with a story. Serif headlines, italic names, small-caps metadata, warm paper | [editorial.md](mockup-sheet/references/themes/editorial.md) | [editorial.css](mockup-sheet/assets/themes/editorial.css) |
| **Swiss** | Studios, architects, exhibitions, precise tech and SaaS. A visible 12-column grid, one sans, flush left, one red | [swiss.md](mockup-sheet/references/themes/swiss.md) | [swiss.css](mockup-sheet/assets/themes/swiss.css) |
| **Neobrutalism** | Creator tools, launches, events, young brands. 2px outlines, 4px shadows, highlighted headlines, one signature colour | [neobrutalism.md](mockup-sheet/references/themes/neobrutalism.md) | [neobrutalism.css](mockup-sheet/assets/themes/neobrutalism.css) |
| **Bento** | Dashboards, admin tools, app interfaces. Rounded tiles, dark-first greys, big light numbers, mono labels | [bento.md](mockup-sheet/references/themes/bento.md) | [bento.css](mockup-sheet/assets/themes/bento.css) |

Each theme is drawn from real sites, mostly from Awwwards' curated collections, read from their CSS and screenshots;
see [research.md](mockup-sheet/references/themes/research.md). How to choose and the shared token names are in the
[themes README](mockup-sheet/references/themes/README.md). To use one directly, ask for it by name ("make a design sheet
for X in the Swiss theme").

## Example

[`examples/coffee-shop`](examples/coffee-shop/DESIGN.md): a design sheet for a made-up roaster, built to look and
scroll like [White Coffee](https://white-coffee.com/).

<!-- GIF of the sheet: drag media/sheet-tour.gif into this file on github.com and keep the user-attachments link here -->
<img width="800" height="500" alt="sheet-tour" src="https://github.com/user-attachments/assets/09b4a1f0-faed-4bad-b4cf-14adc5548656" />

## Requirements

- Python 3 with Pillow (`pip install pillow`)
- Node 22+
- Chromium or Chrome (or set `BROWSER=/path/to/chrome`)

## Install

```sh
git clone git@github.com:Zeos-ctrl/mockup-sheet-skill.git ~/src/mockup-sheet-skill
ln -s ~/src/mockup-sheet-skill/mockup-sheet ~/.claude/skills/mockup-sheet
```

The symlink means `git pull` updates the skill. To install for one project only, link into `<project>/.claude/skills/` instead. Prefer a copy? `cp -r mockup-sheet ~/.claude/skills/`.

Restart Claude Code, then ask for mock-ups or a design sheet, e.g. "make a design sheet for X in the style of these sites".

## Uninstall

```sh
rm ~/.claude/skills/mockup-sheet
```

## License

MIT, see [LICENSE](LICENSE).
