// States, phone-only screens and the system.
add('States', 'bag', 'Bag: empty', '<b>Built like White’s 404: sand, one bold title, one button.</b> Then the coffees at their best this week, so an empty bag is a suggestion, not a dead end.',
  screen(emptyState('Nothing in it yet,', ['Your bag', 'is empty'], 'These coffees are at their best this week, so they’ll taste right the day they arrive.',
    '<a class="btn solid" href="#shop">Shop the coffee</a><a class="btn" href="#order">Order ahead</a>', productRow(BEST.slice(0, 3))), {bag: 0}));

add('States', 'missing', 'Page not found', '<b>White’s 404, word for word in layout</b>: sand, a bold title, a button. Ours adds the rest bar: the page is “still resting”, on day 3.',
  screen(emptyState('404,', ['Still', 'resting'], 'We couldn’t find that page. It may have moved, or the link may be wrong.', '<a class="btn solid" href="#home">Back to the website</a>', restbar(3, {big: true})), {bag: 2}));

add('Phone', 'menu', 'Phone: menu', '<b>The menu is the whole screen, in charcoal</b>, with each page in the bold caps and today’s hours under it, because “are you open?” is the most common question on a phone.',
  `<div class="rd">${menuSheet('shop')}</div>`, 'ph');

add('System', 'tokens', 'Palette and type', '<b>Black, white, charcoal and sand, read from White Coffee’s CSS.</b> Two voices: a bold uppercase grotesk for the shop and a serif for the small human lines. No mono. <b>One orange</b>, for one thing: your order is ready.',
  `<div class="rd sys" style="height:auto">
    <div class="sw">${[['--paper', 'Paper'], ['--ink', 'Ink'], ['--dark', 'Charcoal #2d2c2c'], ['--sand', 'Sand #e2deca'], ['--wash', 'Wash'], ['--muted', 'Muted'], ['--rule', 'Hairline'], ['--signal', 'Signal: ready']].map(([k, n]) => `<div><i style="background:var(${k})"></i><span class="cap">${n}</span></div>`).join('')}</div>
    ${title('We are Rest Days', ['Two voices'], {size: 'md', align: 'left'})}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:32px">
      <p><span class="cap mu">Inter Tight 700 · for Suisse Intl Bold</span><br><span style="font:700 40px/1 var(--sans);letter-spacing:-.03em;text-transform:uppercase">Morning Field</span></p>
      <p><span class="cap mu">Instrument Serif · for PP Editorial New</span><br><span class="ser" style="font-size:44px;line-height:1">Ethiopia, Guji, <i>day 12</i></span></p>
    </div>
  </div>`, 'raw');
