// Checks for the Rest Days sheet: every screen rendered, the scroll motion runs, and the interactions work.
// Run: sh ../../mockup-sheet/scripts/run-chromium.sh screens.html node check-sheet.mjs
import {connect, sleep} from './cdp.mjs';

const {ev, center, mouse, ok, close} = await connect();
await sleep(2500);
const click = async sel => { const c = await center(sel); await mouse('mousePressed', c.x, c.y); await mouse('mouseReleased', c.x, c.y); await sleep(150); };

// every screen rendered (a script that throws drops its add() calls)
const ids = await ev(`[...document.querySelectorAll('.shot')].map(s => s.id)`);
const want = ['home', 'shop', 'coffee', 'stores', 'order', 'status', 'anywhere', 'bag', 'missing', 'menu', 'tokens', 'lab',
  'c-title', 'c-restbar', 'c-pack', 'c-product', 'c-store', 'c-status'];
ok('all screens rendered', want.every(i => ids.includes(i)), want.filter(i => !ids.includes(i)));
ok('pages come before components', ids.indexOf('home') < ids.indexOf('c-title'));

// no mono font anywhere in the product
const mono = await ev(`[...document.querySelectorAll('.win *')].filter(e => /mono/i.test(getComputedStyle(e).fontFamily)).length`);
ok('no mono font in the frames', mono === 0, mono);

// orange only on the order-ready surfaces (the notice and the ready card), and it is there
const orange = await ev(`[...document.querySelectorAll('.fit .win *')].filter(e => { const s = getComputedStyle(e);
  return [s.backgroundColor, s.color, s.borderTopColor].includes('rgb(226, 86, 15)') || s.backgroundImage.includes('226, 86, 15'); })
  .filter(e => !e.closest('.notice, .os.ready')).map(e => e.closest('.shot').id + ':' + e.className)`);
ok('signal colour only on the ready card and notice', orange.length === 0, orange);
ok('the ready card is orange', await ev(`getComputedStyle(document.querySelector('#status .fit .os.ready')).backgroundImage.includes('226, 86, 15')`));

// smooth wheel scrolling glides, and the collage moves at different speeds
await ev(`document.querySelector('#home').scrollIntoView()`); await sleep(300);
const c = await center('#home .fit .scroll');
for (let i = 0; i < 20; i++) { await mouse('mouseWheel', c.x, c.y).catch(() => {}); }
await ev(`smoothTo(document.querySelector('#home .fit .scroll'), 2600)`); await sleep(250);
const mid = await ev(`document.querySelector('#home .fit .scroll').scrollTop`);
await sleep(1800);
const end = await ev(`document.querySelector('#home .fit .scroll').scrollTop`);
ok('smooth scroll eases to its target', mid > 0 && mid < 2600 && Math.abs(end - 2600) < 2, [mid, end]);
const par = await ev(`[...document.querySelectorAll('#home .fit .slow [data-speed]')].map(e => e.style.translate)`);
ok('parallax layers move by different amounts', new Set(par).size > 1, par);

// titles and images reveal on scroll
await ev(`smoothTo(document.querySelector('#home .fit .scroll'), 1400)`); await sleep(2200);
ok('range title revealed', await ev(`document.querySelector('#home .fit .range .tt').classList.contains('go')`));
ok('packshots settled in', await ev(`getComputedStyle(document.querySelector('#home .fit .range .zoom > .pack')).transform === 'none'`));

// + on the menu turns into a counter, − at 1 turns it back
await click('#order .fit .mrow .step-add');
ok('menu: + adds one', await ev(`document.querySelector('#order .fit .mrow .step b')?.textContent`) === '1');
await click('#order .fit .mrow .step button[aria-label="One less"]');
ok('menu: − at 1 takes it off', await ev(`!!document.querySelector('#order .fit .mrow .step-add')`));

// choices pick one; a full pickup slot can't be picked
await click('#coffee .fit .dt-opt:nth-child(2) .seg>button:nth-child(3)');
ok('grind: picks Espresso', await ev(`document.querySelector('#coffee .fit .dt-opt:nth-child(2) [aria-checked=true]').textContent`) === 'Espresso');
await click('#order .fit .osum .seg>button:first-child');
ok('pickup: full slot not picked', await ev(`document.querySelector('#order .fit .osum .seg [aria-checked=true]').textContent`) === '8:50');

// motion lab: mark ready turns the card orange
await click('[data-bench=ready] [data-play]');
ok('lab: card turns ready', await ev(`!!document.querySelector('[data-bench=ready] .os.ready')`));

close();
