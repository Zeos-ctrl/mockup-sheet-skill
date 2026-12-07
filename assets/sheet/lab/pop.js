// Bench: POP IN. The animation itself lives in app.css (.pop), so the product uses the same CSS.
BENCH.pop = () => bench('pop', 'POP IN', '<span class="well" style="width:120px;height:160px;background:var(--paper)"></span>',
  '<button class="btn" data-play style="height:40px">PLAY</button>', 'What it is for and how long it takes.');
WIRE.pop = b => { b.querySelector('[data-play]').onclick = () => replay(b.querySelector('.well'), 'pop'); };
