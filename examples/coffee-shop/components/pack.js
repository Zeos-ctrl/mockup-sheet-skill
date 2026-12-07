// Packshot — a generated product photo, after White Coffee's: a carton on a grey seamless backdrop, soft light from
// the top left, a floor shadow, and a window in the carton with a gradient of light behind it.
// Styles: components/pack.css. Drawn in CSS, so it needs no photo and the day printed on the carton stays true.
// props: c (COFFEES entry: box colour, ink, art gradient, window shape), opts {tone: '' | 'dark' backdrop}
// Sized by its container (container query units): any width works, from a thumbnail to the product page.
const pack = (c, {tone = ''} = {}) => `<div class="pack ${tone}${c.soldOut ? ' out' : ''}" role="img" aria-label="${c.name}, a ${c.use.toLowerCase()} coffee from ${c.origin}">
  <div class="pack-box" style="--box:${c.box};--bink:${c.ink}">
    <i class="pack-win ${c.win}" style="background:${c.art}"></i>
    <span class="pack-mark">rest days</span>
    <span class="pack-name">${c.name}<br><b>${c.notes.split(', ').slice(0, 2).join(', ')}. ${c.use}.</b></span>
    <i class="pack-ticks" style="--d:${c.day}"></i>
  </div>
</div>`;

demo('pack', 'Packshot', '<b>Generated, not photographed.</b> White Coffee shoots cartons on grey paper with a window of light; these are drawn in CSS the same way, each coffee with its own carton colour and window shape. The tiny ticks along the bottom are the rest bar, printed on the box.', [
  ...COFFEES.map(c => [`pack(C.${c.id})`, `<div style="width:220px">${pack(c)}</div>`]),
]);
