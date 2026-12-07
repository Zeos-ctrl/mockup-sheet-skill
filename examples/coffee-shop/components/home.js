// Home sections — the long scrolling page, in White Coffee's order: charcoal hero, a tall photo, the range on white,
// a charcoal collage, the cafés, the playlist, the footer. Styles: components/home.css
// Each section is its own function so pages can reuse them (the café list is also on Stores).

const homeHero = () => `<section class="sec dark hero">
  ${title('We are Rest Days', ['Roasted,', 'then', 'rested'], {size: 'xl', tag: 'h1'})}
  <p class="hero-p rv" data-reveal style="--d:400">Specialty coffee that rests for a week before we sell it.<br>Three cafés where you can do the same.</p>
  <a class="btn rv" data-reveal style="--d:550" href="#about">About us</a>
  <div class="hero-pics">${photo('pourover', {ratio: '4/5', speed: -.12, cls: 'hp-a'})}${photo('latte', {ratio: '1/1', speed: .1, cls: 'hp-b'})}</div>
</section>`;

const homeRange = coffees => `<section class="sec range">
  ${title('Six coffees, each on its day,', ['At their best', 'this week'])}
  ${productRow(coffees.slice(0, 3))}
  <div class="range-more"><a class="btn" href="#shop">Shop all coffees</a></div>
</section>`;

const homeSlow = () => `<section class="sec dark slow">
  <div class="slow-pics">
    ${photo('cherries', {ratio: '3/4', speed: .14, cls: 'sp-a'})}${photo('interior', {ratio: '16/10', speed: -.08, cls: 'sp-b'})}${photo('counter', {ratio: '4/3', speed: .2, cls: 'sp-c'})}
  </div>
  ${title('', ['Slow,', 'on purpose'])}
  <p class="slow-p rv" data-reveal>We roast on Mondays and wait.<br>Fresh coffee is full of gas and tastes sharp; a week later it tastes like itself.</p>
  <a class="btn rv" data-reveal href="#about">Why we wait</a>
</section>`;

// the café list: bold name, serif address, the wait right now (White's store rows)
const storeRows = stores => `<ul class="srows">${stores.map(s => `<li class="srow">
  <h3>${s.name}</h3><span class="ser">${s.addr}</span><span class="srow-now">${s.open} · ${s.now}</span><a class="srow-a cap" href="#stores">Find out more <i>+</i></a></li>`).join('')}</ul>`;
const homeStores = stores => `<section class="sec stores">
  ${title('Come and sit,', ['Rest Days', 'cafés'])}
  ${storeRows(stores)}
  <div class="strip">${stores.map(s => photo(s.photo, {ratio: '4/3', zoom: false})).join('')}${photo('pourover', {ratio: '4/3', zoom: false})}</div>
</section>`;

// the playlist: three lines of track names drifting in opposite directions
const marquee = lines => `<div class="mq">${lines.map((l, i) => { const s = l.map(t => `<span>${t},</span>`).join(''); return `<div class="mq-l${i % 2 ? ' rev' : ''}"><div>${s}${s}</div></div>`; }).join('')}</div>`;
const homePlaylist = () => `<section class="sec dark playlist">${title('On the speakers', ['Playlist'], {size: 'md'})}${marquee(PLAYLIST)}<div class="range-more"><a class="btn">Listen along</a></div></section>`;

const footer = () => `<footer class="sec foot">
  <p class="foot-t">Roasted on Mondays. Rested for a week. Poured every day.</p>
  <div class="foot-boxes">
    <div><span class="cap">Newsletter</span><p class="ser">Know when it’s ready</p><label class="foot-in"><input placeholder="Your email"><b>Go</b></label></div>
    <div><span class="cap">Jobs</span><p class="ser">Want to join us?</p><a class="btn">Learn more</a></div>
    <div><span class="cap">Take your time</span><p class="ser">Skip the queue</p><a class="btn" href="#order">Order ahead</a></div>
  </div>
  <div class="foot-b"><span class="cap">Coffee, baking,<br>filter on tap</span><span class="foot-mark">rest days</span><span class="cap" style="text-align:right">Open<br>every day</span></div>
</footer>`;

demo('store', 'Café rows and playlist', '<b>Bold name, serif address</b>, exactly as White Coffee lists its shops, with the wait right now on the right. The playlist drifts sideways in the serif italic.', [
  ['storeRows(STORES)', `<div class="rd" style="width:1100px;height:auto;padding:0 24px">${storeRows(STORES)}</div>`],
  ['marquee(PLAYLIST)', `<div class="rd" style="width:1100px;height:auto"><div class="sec dark" style="padding:24px 0">${marquee(PLAYLIST)}</div></div>`],
]);
