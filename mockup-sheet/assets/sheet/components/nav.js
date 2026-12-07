// Nav — top bar of every site screen. Styles: components/nav.css
// props: right (string) — the label on the right-hand button
const nav = (right = 'BAG 0') => `<nav class="nav"><button aria-label="Menu">≡</button><span>PROJECT</span><button>${right}</button></nav>`;

demo('nav', 'Nav', '<b>Name in the middle, actions at the edges.</b> The right label carries the bag count.', [
  ["nav()", `<div style="width:390px">${nav()}</div>`],
  ["nav('BAG 2')", `<div style="width:390px">${nav('BAG 2')}</div>`],
]);
