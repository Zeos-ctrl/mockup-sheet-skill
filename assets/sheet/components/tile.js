// Tile — one item in a grid. Styles: components/tile.css
// props: p {code, t} — an entry from ITEMS
// states: default, hover (image well scales to 1.02)
const tile = p => `<button class="tile"><span class="well"></span><span>${p.code}</span></button>`;
// Grid — tiles in columns. props: items (array), cols (number, default 3)
const grid = (items, cols = 3) => `<div class="grid" style="--cols:${cols}">${items.map(tile).join('')}</div>`;

demo('tile', 'Tile and grid', '<b>The image does the work; the label stays small.</b> Hover lifts the image, not the label.', [
  ['tile(ITEMS[0])', `<div style="width:120px">${tile(ITEMS[0])}</div>`],
  ['grid(ITEMS)', `<div style="width:390px">${grid(ITEMS)}</div>`],
]);
