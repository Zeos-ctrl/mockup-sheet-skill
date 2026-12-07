// Detail — one coffee's page: the packshot held still on the left while the facts scroll on the right.
// Styles: components/detail.css. Uses pack, seg, restbar.
// props: c (COFFEES entry)
const detail = c => `<section class="dt">
  <div class="dt-pic"><div class="zoom" data-reveal>${pack(c)}</div></div>
  <div class="dt-info">
    <a class="cap dt-back" href="#shop">← All coffees</a>
    ${title(c.origin + ',', c.name.split(' '), {size: 'l', align: 'left', tag: 'h1'})}
    <p class="dt-notes ser">${c.notes}.</p>
    <div class="dt-buy rv" data-reveal>
      <div class="dt-opt"><span class="cap">Size</span>${seg('Size', [`250 g · ${money(c.price)}`, `1 kg · ${money(c.price * 3.4)}`])}</div>
      <div class="dt-opt"><span class="cap">Grind</span>${seg('Grind', ['Whole bean', 'Filter', 'Espresso', 'Cafetière'])}</div>
      <button class="btn solid big wide">Add to bag · ${money(c.price)}</button>
      <p class="dt-ship">Ships Tuesday. It arrives on day ${c.day + 2}, still at its best.</p>
    </div>
    <div class="dt-rest">${restbar(c.day, {big: true})}</div>
    <dl class="dt-facts">${[['Producer', c.producer], ['Process', c.process], ['Altitude', c.altitude], ['Variety', c.variety], ['Roasted', `Monday, day ${c.day}`]]
      .map(([k, v]) => `<div><dt class="cap">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <div class="dt-brew"><span class="cap">Brew it</span><div>${[['15 g', 'coffee'], ['250 g', 'water'], ['94°', 'heat'], ['3:00', 'time']].map(([v, k]) => `<p><b>${v}</b><span class="cap">${k}</span></p>`).join('')}</div></div>
  </div>
</section>`;
