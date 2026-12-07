# mockup-sheet

A Claude Code skill that turns a product idea plus reference websites into a full UI design sheet: `DESIGN.md`, shared tokens CSS, one file per UI component, and a `screens.html` that composes them into every page as desktop + phone mock-ups, day/night themes, a playable motion lab, and headless-browser checks.

See [`mockup-sheet/SKILL.md`](mockup-sheet/SKILL.md) for how it works.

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
