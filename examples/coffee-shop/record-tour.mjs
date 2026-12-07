// Run: sh ../../mockup-sheet/scripts/run-chromium.sh screens.html node record-tour.mjs /tmp/tour   (then encode with ffmpeg, see DESIGN.md)
// Record screens.html itself: the sheet's top bar, frames and notes, scrolling page to page, a scroll inside the
// Home frame, a switch to the night theme, and the component gallery. Timed JPEG frames + ffmpeg concat list.
import {connect, sleep} from './cdp.mjs';
import fs from 'fs';
const out = process.argv[2], DUR = 24000; fs.mkdirSync(out, {recursive: true});
const s = await connect();
await s.cdp('Emulation.setDeviceMetricsOverride', {width: 1440, height: 900, deviceScaleFactor: 1, mobile: false});
await s.ev(`localStorage.clear(); location.reload()`); await sleep(3500);
await s.ev(`(() => {
  // a soft window scroller, so page-to-page moves glide like the frames do
  let target = scrollY, cur = scrollY, raf = 0;
  const step = () => { cur += (target - cur) * .075; if (Math.abs(target - cur) < .5) cur = target; scrollTo(0, cur); raf = cur !== target ? requestAnimationFrame(step) : 0; };
  window.glide = y => { target = y; if (!raf) raf = requestAnimationFrame(step); };
  const at = id => document.getElementById(id).getBoundingClientRect().top + scrollY - 56;
  const tt = document.querySelector('#home .fit .tt');
  tt.querySelectorAll('.tt-l>span').forEach(e => e.style.transition = 'none'); tt.classList.remove('go'); void tt.offsetWidth;
  tt.querySelectorAll('.tt-l>span').forEach(e => e.style.transition = '');
  const sc = document.querySelector('#home .fit .scroll');
  const plan = [
    [500, () => tt.classList.add('go')],
    [2600, () => smoothTo(sc, 1250)],                 // inside the Home frame: the range rises in
    [5200, () => smoothTo(sc, 3350)],                 // the collage with parallax
    [7600, () => glide(at('shop'))],
    [9600, () => glide(at('coffee'))],
    [11600, () => glide(at('stores'))],
    [13600, () => glide(at('order'))],
    [15600, () => glide(at('status'))],
    [17400, () => document.querySelector('[data-t=dark]').click()],
    [18400, () => glide(at('shop'))],
    [20800, () => glide(at('c-pack'))],
  ];
  for (const [t, f] of plan) setTimeout(f, t);
})()`);
const t0 = Date.now(), frames = []; let i = 0;
while (Date.now() - t0 < DUR) {
  const t = Date.now() - t0;
  const {data} = await s.cdp('Page.captureScreenshot', {format: 'jpeg', quality: 88});
  fs.writeFileSync(`${out}/f${String(i).padStart(4, '0')}.jpg`, Buffer.from(data, 'base64'));
  frames.push(t); i++;
}
const name = k => `f${String(k).padStart(4, '0')}.jpg`;
fs.writeFileSync(out + '/list.txt', frames.map((t, k) => `file '${name(k)}'\nduration ${(((frames[k + 1] ?? t + 80) - t) / 1000).toFixed(3)}`).join('\n') + `\nfile '${name(i - 1)}'\n`);
console.log('frames', i, 'avg ms', Math.round(DUR / i));
s.close();
