// Order ahead: building an order, then the order being ready.
add('Order ahead', 'order', 'Order ahead', '<b>Pick, pay, walk in.</b> The menu says which coffee is in the grinder and what day it’s on, so the café and the shop tell one story. You choose a pickup time rather than “as soon as possible”, so it’s made four minutes before you arrive.',
  screen(`<div class="order"><div class="order-main">
      <div class="order-head">${title('Skip the queue,', ['Order ahead'], {size: 'md', align: 'left'})}${seg('Store', STORES.map(s => s.name))}</div>
      ${menuCols(MENU, {fw: 2, f1: 1, bun: 1})}
      <div class="howto">${[['1', 'Pick a time', 'Choose when you’ll be there. Full slots are crossed out.'], ['2', 'We start four minutes before', 'So it’s hot when you walk in, not ten minutes early.'], ['3', 'It’s on the shelf', 'By the window, with your name on it. No queue.']]
        .map(([n, t, d]) => `<div><b>${n}</b><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
    </div>${orderSum(ORDER)}</div>` + footer(), {active: 'order', bag: 2}));

add('Order ahead', 'status', 'Order ready', '<b>The only orange surface on the site.</b> White Coffee uses no colour at all, so when this appears it can only mean one thing: your coffee is waiting. The side keeps the receipt and what to do if something’s wrong.',
  screen(`<div class="status">${orderStatus(ORDER, 'ready')}<div class="status-side">${receipt(ORDER)}
    <div class="status-help"><p class="ser">Something wrong?</p><p>Not on the shelf: tell anyone behind the bar your name and order number, R-214. Wrong drink: we’ll make it again.</p><a class="btn">Call Mill Lane</a></div></div></div>`, {active: 'order'}));

add('Order ahead', 'anywhere', 'Any page, while it’s ready', '<b>The notice follows you round the site</b> until you pick the order up. It’s a thin outlined bar, not a filled one, so it doesn’t shout over White’s calm black and white.',
  screen(homeHero() + homeRange(COFFEES), {tone: 'dark', notice: notice('Your order R-214 is ready at Mill Lane, on the shelf by the window.', 'See order')}));
