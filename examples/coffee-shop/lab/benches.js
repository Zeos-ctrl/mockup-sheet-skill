// Motion lab benches. Each animation's CSS lives with its component; these only replay it.
BENCH.title = () => bench('title', 'TITLE LINES RISE', `<div class="rd" style="background:var(--dark);color:var(--on-dark);height:100%;width:100%;display:grid;place-items:center">${title('We are Rest Days', ['Roasted,', 'then rested'], {size: 'md'})}</div>`,
  '<button class="btn" data-play>Play</button>', 'Each line slides up out of a mask over 1.2 s, 90 ms after the one before. White Coffee does the same on every section title.');
WIRE.title = b => { b.querySelector('[data-play]').onclick = () => replay(b.querySelector('.tt'), 'go'); };

BENCH.zoom = () => bench('zoom', 'IMAGE SETTLES IN', `<div class="rd" style="background:none;height:auto;width:220px"><div class="zoom">${pack(C.light)}</div></div>`,
  '<button class="btn" data-play>Play</button>', 'Starts at 118% and eases down to its frame over 1.9 s. On the site it runs when a photo or packshot scrolls into view.');
WIRE.zoom = b => { b.querySelector('[data-play]').onclick = () => replay(b.querySelector('.zoom'), 'go'); };

BENCH.rest = () => bench('rest', 'REST BAR LIGHTS UP', `<div class="rd" style="background:none;height:auto;width:260px">${restbar(12, {big: true})}</div>`,
  '<button class="btn" data-play>Play</button>', 'Lit days come on left to right, 30 ms apart. Under a second for a full bar.');
WIRE.rest = b => { b.querySelector('[data-play]').onclick = () => replay(b.querySelector('.rb'), 'go'); };

BENCH.ready = () => bench('ready', 'MAKING → READY', `<div class="rd" style="background:none;width:620px;height:auto;flex:none;scale:.48">${orderStatus(ORDER, 'making')}</div>`,
  '<button class="btn" data-play>Mark ready</button>', 'The card crossfades to orange over 0.5 s, then its bright core drifts, one loop every 10 s.');
WIRE.ready = b => {
  b.querySelector('[data-play]').onclick = e => {
    const host = b.querySelector('.stage .rd'), ready = e.target.textContent === 'Mark ready';
    host.innerHTML = orderStatus(ORDER, ready ? 'ready' : 'making');
    host.querySelector('.tt').classList.add('go');
    host.firstElementChild.animate([{opacity: .3, filter: 'saturate(0)'}, {opacity: 1, filter: 'none'}], {duration: 500, easing: 'ease-out'});
    e.target.textContent = ready ? 'Back to making' : 'Mark ready';
  };
};
