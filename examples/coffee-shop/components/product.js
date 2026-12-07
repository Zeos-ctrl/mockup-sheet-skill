// Product card — one coffee, laid out like White Coffee's range: the packshot, then the name in bold caps with the
// price on the right, the notes under it. Ours adds the day it's on. Styles: components/product.css
// props: c (COFFEES entry)
// states: at its best · still good · resting ("Ready Friday", pre-order) · last few bags · sold out
const status = c => c.soldOut ? 'Sold out' : c.ready ? `Resting · ready ${c.ready}` : c.left ? `Last ${c.left} bags` : `Day ${c.day} · ${restPhase(c.day)}`;
const product = (c, {tone = ''} = {}) => `<a class="prod${c.soldOut ? ' out' : ''}" href="#coffee">
  <div class="zoom" data-reveal>${pack(c, {tone})}</div>
  <div class="prod-h"><h3>${c.name}</h3><span>${c.soldOut ? 'Sold out' : 'from ' + money(c.price)}</span></div>
  <p class="prod-n">${c.notes}</p>
  <div class="prod-d">${restbar(c.day)}<span class="cap">${status(c)}</span></div>
</a>`;
// a row (home: three big) or the full grid (shop)
const productRow = (list, cols = 3) => `<div class="prods" style="--cols:${cols}">${list.map(c => product(c)).join('')}</div>`;

demo('product', 'Product card', '<b>Name and price on one line, like the reference; the day it’s on underneath.</b> A resting coffee says when it’s ready instead of a stock level; a sold-out one greys its carton.', [
  ['product(C.field)', `<div class="rd" style="width:360px;height:auto">${product(C.field)}</div>`],
  ['product(C.wind) · resting', `<div class="rd" style="width:360px;height:auto">${product(C.wind)}</div>`],
  ['product(C.shift) · sold out', `<div class="rd" style="width:360px;height:auto">${product(C.shift)}</div>`],
]);
