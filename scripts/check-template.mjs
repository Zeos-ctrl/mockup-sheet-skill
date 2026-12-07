// Template for an interaction check. Copy next to the sheet, rename (check-lab.mjs), and replace the examples.
// Run: sh scripts/run-chromium.sh design/screens.html node check-lab.mjs
import {connect, sleep} from './cdp.mjs';

const {ev, hold, drag, ok, close} = await connect();
await sleep(1500);

// a button that has to be held: hold it, then read the result from the DOM
await hold('[data-bench=print] .hold', 1500);
const label = await ev(`document.querySelector('[data-bench=print] .hold').textContent`);
ok('print: progresses while held', /PRINTING|HOLD/.test(label), label);

// a click that plays an animation: click, wait for it to end, check the end state
await ev(`document.querySelector('[data-bench=crumple] [data-play]').click()`);
await sleep(1600);
ok('crumple: bin count went up', (await ev(`document.querySelector('[data-bench=crumple] .bin span').textContent`)) === 'BIN (3)');

// a drag: pick up, move over a target, check hover state, drop, check result
const drop = await drag('[data-bench=drag] .library>button', '[data-bench=drag] .bin');
ok('drag: target reacts on hover', (await ev(`document.querySelector('[data-bench=drag] .bin').classList.contains('near')`)));
await drop(); await sleep(1600);
ok('drag: item removed after drop', (await ev(`document.querySelectorAll('[data-bench=drag] .library>button').length`)) === 1);

close();   // exits 1 if any check failed
