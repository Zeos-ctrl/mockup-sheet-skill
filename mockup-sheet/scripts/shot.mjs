// Screenshot frames of a running sheet.
// usage (through run-chromium.sh): node shot.mjs '[{"sel":"#shop .ph","out":"/tmp/shop.png","theme":"dark","hold":["#x .btn",2000]}]'
// theme: light (default) | dark. hold: press and hold an element for N ms before the screenshot.
import {connect, sleep} from './cdp.mjs';

const s = await connect();
await sleep(2000);                                   // fonts and generated frames
for (const {sel, out, theme, hold} of JSON.parse(process.argv[2])){
  await s.theme(theme);
  if (hold) await s.hold(hold[0], hold[1]);
  await s.shot(sel, out);
  console.log('wrote', out);
}
s.close();
