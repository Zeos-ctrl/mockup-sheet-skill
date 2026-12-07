// Seg — pick one of a few (size, grind, filter, store, pickup time). Styles: components/seg.css
// props: name (aria label), opts (labels; prefix '!' for unavailable), on (index), cls ('' boxed | 'links' underlined text)
// states: picked, not picked, unavailable (struck through, so you can see why it's missing)
// Behaviour: click picks one. Delegated, so it works in every frame.
const seg = (name, opts, on = 0, cls = '') => `<div class="seg ${cls}" role="radiogroup" aria-label="${name}">${opts.map((o, i) => {
  const off = o.startsWith('!');
  return `<button role="radio" aria-checked="${i === on}"${off ? ' disabled' : ''}>${off ? o.slice(1) : o}</button>`;
}).join('')}</div>`;
document.addEventListener('click', e => {
  const b = e.target.closest('.seg>button:not([disabled])');
  if (b) for (const x of b.parentNode.children) x.setAttribute('aria-checked', x === b);
});
