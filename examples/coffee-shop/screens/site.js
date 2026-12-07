// Site pages. The sheet shows the pages first, then the system and a few components.
GROUP_ORDER.splice(0, GROUP_ORDER.length, 'Site', 'Order ahead', 'States', 'Phone', 'System', 'Motion lab', 'Components');
const BEST = COFFEES.filter(c => !c.soldOut && !c.ready);

add('Site', 'home', 'Home', '<b>One long page, in White Coffee’s order and rhythm.</b> Charcoal and white sections alternate; each opens with a small serif line over a huge bold title. <b>Scroll inside the frame</b>: titles rise in line by line, photos settle into their frames, the collage moves at different speeds and the playlist drifts sideways.',
  screen(homeHero() + homeRange(COFFEES) + homeSlow() + homeStores(STORES) + homePlaylist() + footer(), {bag: 2, tone: 'dark'}));

add('Site', 'shop', 'Shop', '<b>The whole shelf, laid out like White’s range.</b> Big packshots, the name and price on one line, the notes, then the day each coffee is on. Second Wind is still resting, so it says when it will be ready instead of a price.',
  screen(`<section class="sec">${title('Six coffees, each on its day,', ['The shelf'])}
    <div style="display:flex;justify-content:center;margin:48px 0 72px">${seg('Filter', ['All', 'Filter', 'Espresso', 'Decaf'], 0, 'links')}</div>
    ${productRow(COFFEES)}</section>` + footer(), {active: 'shop', bag: 2}));

add('Site', 'coffee', 'Coffee: Morning Field', '<b>The carton stays still while the facts scroll past it.</b> The day it’s on sits right under the buy button, and shipping is promised in rest days (“arrives on day 14, still at its best”). The brew recipe is four big numbers you can read from across a kitchen.',
  screen(detail(C.field) + `<section class="sec" style="border-top:1px solid var(--rule)">${title('Also at its best,', ['This week'], {size: 'md'})}<div style="margin-top:64px">${productRow([C.table, C.light, C.hours])}</div></section>` + footer(), {active: 'shop', bag: 2}));

add('Site', 'stores', 'Stores', '<b>Three cafés, each a different room.</b> White Coffee says “each shop, its own design”; here each café gets a big photo and its own facts, alternating sides as you scroll. “Right now” gives a wait in minutes.',
  screen(`<section class="sec">${title('Come and sit,', ['Three cafés'])}</section><section class="sec" style="padding-top:0"><div class="sfeats">${STORES.map(storeFeature).join('')}</div></section>` + footer(), {active: 'stores', bag: 2}));
