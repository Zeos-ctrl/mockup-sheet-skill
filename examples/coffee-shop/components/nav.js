// Nav — White Coffee's header: small links left, the serif wordmark centred, bag right, a hairline under it.
// Styles: components/nav.css
// props: active (page id), bag (count), tone ('' light | 'dark' over a charcoal section)
// phone: wordmark left, Bag and Menu right; Menu opens menuSheet().
const NAV = [['shop', 'Shop'], ['order', 'Order ahead'], ['stores', 'Stores'], ['about', 'About']];
const nav = (active = '', bag = 0, tone = '') => `<nav class="nav ${tone}">
  <div class="nav-l">${NAV.map(([id, t]) => `<a href="#${id}"${id === active ? ' class="on" aria-current="page"' : ''}>${t}</a>`).join('')}</div>
  <a class="nav-mark" href="#home">rest days</a>
  <div class="nav-r"><a href="#bag">Bag (${bag})</a><button class="nav-menu">Menu</button></div>
</nav>`;

// Menu sheet — the phone's open menu: the pages in bold caps, then today's hours.
const menuSheet = (active = '') => `<div class="msheet">
  <div class="nav dark"><span class="nav-mark">rest days</span><div class="nav-r"><button class="nav-menu">Close</button></div></div>
  <ul>${NAV.map(([id, t]) => `<li><a href="#${id}"${id === active ? ' class="on"' : ''}>${t}</a></li>`).join('')}<li><a href="#bag">Bag (2)</a></li></ul>
  <div class="msheet-h">${STORES.map(s => `<p><span>${s.name}</span><span class="ser">${s.open}</span></p>`).join('')}</div>
</div>`;
