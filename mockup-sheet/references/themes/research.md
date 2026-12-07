# Theme research

What the themes are based on: real sites, mostly from Awwwards' curated collections, read from their CSS
(`scripts/extract_style.py`) and screenshotted at four scroll depths. December 2026. Re-check before relying on a
specific site; several Awwwards entries now point at dead or hijacked domains (noted below).

## Editorial

**Sources.** Awwwards *Magazine / Blog* and *Storytelling*: [The Fold](https://thefold.news),
[The Explora Journal](https://explorajourneys.com/int/en/explora-journal), [Letters from Venus](https://www.lettersfromvenus.com/),
[Fried Egg Golf](https://www.thefriedegg.com/). Also [Kinfolk](https://www.kinfolk.com/), [The New Yorker](https://www.newyorker.com/),
[It's Nice That](https://www.itsnicethat.com/), and [White Coffee](https://white-coffee.com/) for the brand variant.
Dead or hijacked: Life in Vogue, 10011 Mag; Applied Arts didn't render.

**Two families.**
- *Magazine* (The Fold, Explora, Kinfolk, Venus, New Yorker): serif-led. Headlines in a serif, usually **regular or
  light, not bold**, often centred; names and emphasis in *italic* ("Ceramic artist *Latika Nehra*"); body text in a
  serif too (New Yorker: Caslon; It's Nice That: Bradford), with the interface and labels in a sans (Graphik, Labil).
- *Brand* (White Coffee): bold uppercase grotesk titles with a serif surtitle, sans body. A brand dressed as a
  magazine.

**Colour.** Warm paper grounds (The Fold newsprint ≈ `#efe9df`, Explora ≈ `#ece6df`) or plain white (Kinfolk, Venus);
near-black ink (`#231f20` New Yorker); one rubric colour at most (New Yorker red `#db3334`, It's Nice That purple
`#8147ff`); black sections for a featured story (Venus).

**Patterns.** Metadata lines in small tracked sans caps with middots ("INTERVIEW · OMAN · LONDON", "THE DESTINATIONS ·
8 MIN READ"); a masthead with edition details (issue, date, weather, "First edition"); section headings with a hairline
running to "View all" on the right; a black block behind one headline line (The Fold); cover-style issue pages
("ISSUE 61 / THE PLAY ISSUE", the cover image centred); lots of air; photographs mostly in colour, some black and white.

## Swiss

**Sources.** Awwwards *Grid layout*: [Grids by Obys](https://grids.obys.agency/), [DES by Obys](https://des.obys.agency/),
[XV Bienal](https://xv.labienal.es/), [Arte Charpentier](https://www.arte-charpentier.com/fr/). Also
[Experimental Jetset](https://www.experimentaljetset.nl/) and [Vitsœ](https://www.vitsoe.com/gb). Dead: jinsupark.com;
Oaks Lane didn't render.

**Colour.** Light grey grounds (`#f0f0f0` Obys, Vitsœ) or pure white (Jetset, Charpentier); black type; one accent used
once (Vitsœ red `#d72000`, Jetset blue `#00f` links, Charpentier one yellow-orange block); colour lives in photographs.

**Type.** Helvetica and its relatives, at **regular or medium weight more than bold** (Jetset's "time / thing / space",
DES's paragraphs); tight tracking on big sizes (Vitsœ −1px to −15px); statements set as **large paragraphs, 28–32px**;
tiny metadata (11–12px) built with slashes ("2026 / 6h / 02 Season"). Jetset sets its navigation in Courier: a sans with
a mono is authentic here.

**Patterns.** The grid is **visible**: hairline column rules across the page (Grids, DES, Charpentier); huge words
cropped at the edge of the screen; black squares and constructed geometric letters; a modular grid of square cells
alternating words and images (Jetset); short stacked sentences ("Architecture. Recherche. Technique."); `1fr 2fr`
splits (Vitsœ); numbered sections.

## Brutalism and neobrutalism

**Sources.** Awwwards *Brutalism* collection: [Foreign Policy](http://foreignpolicy.design), [Han Kjøbenhavn](https://hankjobenhavn.com/),
[Heller Studio](https://heller.tv/), [Candy Chiu](http://candychiu.com). Neobrutalism canon: [Gumroad](https://gumroad.com/),
[Feastables](https://feastables.com/), [RetroUI](https://www.retroui.dev/), [neobrutalism.dev](https://www.neobrutalism.dev/);
[NN/g on neobrutalism](https://www.nngroup.com/articles/neobrutalism/). Dead or hijacked: yoyoyo.photos; Roze Bunker and
Design Thinkers didn't render.

**Raw brutalism** (the Awwwards collection): one flat saturated field over the whole screen (Foreign Policy electric
blue + acid green, Candy Chiu orange-red, Heller black); default-looking or monospace type, often tiny; underlined
links; terminal and ASCII motifs (Han's boot screen); huge type that overlaps or glitches. **No shadows, no outlines.**

**Neobrutalism** (the canon):
- **Grounds are pale and tinted**: Gumroad `#f4f4f0`, RetroUI `#f6f7eb` / `#f5f0e6`, neobrutalism.dev pale blue with a
  **grid-paper** pattern.
- **Outlines 2px, shadows 4px** (RetroUI uses 2, 3, 4 and 6px shadows; Gumroad `.25rem`), black, no blur; things lift
  on hover (translate −2px) and press on click.
- **One signature colour** (Gumroad pink `#ff90e8`, RetroUI yellow `#ffdb33`) with one or two supporting colours
  (Gumroad yellow `#ffc900`; neobrutalism.dev `#5294ff`, `#facc00`, `#05e17a`, `#ff4d50`).
- **Friendly geometric grotesks**: ABC Favorit (Gumroad), DM Sans (neobrutalism.dev), Lexend, Bricolage Grotesque,
  Syne, Space Mono (RetroUI); Feastables uses Druk Wide for shouting.
- **Headlines often in sentence case**, with **highlighter blocks** behind key words (RetroUI, neobrutalism.dev);
  black-outlined flat illustrations; stars and sparkles; icons in outlined boxes.
