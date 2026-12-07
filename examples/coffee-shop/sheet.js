// The sheet engine. Load first; rarely edited. Other files call add() and demo(), and register benches.

// ---------- screens list ----------
const S = [];
// kind: 'win' a desktop page with its phone version beside it (default) · 'ph' phone only · 'long' phone at full height · 'raw' no frame
// src: the file that draws it, shown under the title so a reader can find the code; defaults to the calling script
const add = (grp, id, title, note, html, kind = 'win', src = document.currentScript?.getAttribute('src') ?? '') => S.push({grp, id, title, note, html, kind, src});
// Groups render in this order; any group not listed follows, in the order first added.
const GROUP_ORDER = ['System', 'Components', 'Motion lab'];

// A component's gallery entry: every variant side by side, each labelled with the call that draws it.
// variants: [[label, html], ...]. Wrap a variant in a sized div when the component fills its parent.
const demo = (name, title, note, variants) => add('Components', `c-${name}`, title, note,
  `<div class="ui sys"><div class="demo-variants">${variants.map(([l, h]) => `<figure>${h}<figcaption>${l}</figcaption></figure>`).join('')}</div></div>`,
  'raw', `components/${name}.js`);

// ---------- motion lab: one file per bench in lab/, each sets BENCH[name] and WIRE[name] ----------
const BENCH = {}, WIRE = {};
const bench = (name, title, stage, ctl, note) => `<section class="bench" data-bench="${name}"><header><span>${title}</span><button data-reset>RESET</button></header><div class="stage">${stage}</div><div class="ctl">${ctl}</div><p class="v mu">${note}</p></section>`;
const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

// ---------- hooks: beforeRender(fn) gets the screens list to adjust; afterRender(fn) runs once frames are in the page ----------
// Use them for per-screen variants (e.g. a layout class on some ids) and for wiring product behaviour into rendered frames.
const HOOKS = {before: [], after: []};
const beforeRender = fn => HOOKS.before.push(fn), afterRender = fn => HOOKS.after.push(fn);

// ---------- render, once every script has run ----------
addEventListener('DOMContentLoaded', () => {
  add('Motion lab', 'lab', 'Motion lab', '<b>Every animation, playable.</b> Each bench resets on its own. The same CSS runs here as in the product.',
    `<div class="ui lab" id="lab">${Object.values(BENCH).map(f => f()).join('')}</div>`, 'raw', 'lab/');

  // ---------- render the sheet ----------
  const SBAR = '<div class="sbar" aria-hidden="true"><b>9:41</b><i class="island"></i><span><svg viewBox="0 0 18 12" width="18" height="12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 26 12" width="26" height="12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="2"/></svg></span></div>';
  const phone = (s, long = false) => `<div class="phone${long ? ' long' : ''}" aria-label="${s.title} on a phone"><div class="win m">${SBAR}${s.html}<i class="home" aria-hidden="true"></i></div></div>`;
  const main = document.getElementById('screens'), jump = document.getElementById('jump');
  let grp = '';
  for (const f of HOOKS.before) f(S);
  const rank = g => { const i = GROUP_ORDER.indexOf(g); return i < 0 ? GROUP_ORDER.length : i; };
  const shots = S.map((s, i) => ({...s, i})).sort((a, b) => rank(a.grp) - rank(b.grp) || a.i - b.i);  // stable
  for (const s of shots){
    if (s.grp !== grp){ grp = s.grp; main.insertAdjacentHTML('beforeend', `<h3 class="grp-h">${grp}</h3>`); }
    jump.insertAdjacentHTML('beforeend', `<option value="${s.id}">${grp} · ${s.title}</option>`);
    const body = s.kind === 'raw' ? s.html : s.kind === 'win'
      ? `<div class="pair"><div class="fit"><div class="win">${s.html}</div></div>${phone(s)}</div>`
      : `<div class="pair">${phone(s, s.kind === 'long')}</div>`;
    main.insertAdjacentHTML('beforeend', `<section class="shot" id="${s.id}"><h2>${s.title}</h2>${s.src ? `<p class="shot-src">${s.src}</p>` : ''}<p class="note">${s.note}</p><div class="frame">${body}</div></section>`);
  }

  // ---------- motion lab wiring: WIRE[name](benchElement); RESET re-renders the bench and wires it again ----------
  const labEl = document.getElementById('lab');
  for (const b of labEl.querySelectorAll('.bench')) WIRE[b.dataset.bench]?.(b);
  labEl.addEventListener('click', e => {
    if (!e.target.matches('[data-reset]')) return;
    const old = e.target.closest('.bench'), name = old.dataset.bench;
    old.insertAdjacentHTML('afterend', BENCH[name]()); const nb = old.nextElementSibling; old.remove(); WIRE[name]?.(nb);
  });
  for (const f of HOOKS.after) f();

  // ---------- jump and theme (theme choice remembered per browser) ----------
  jump.addEventListener('change', () => document.getElementById(jump.value).scrollIntoView({behavior: 'smooth'}));
  const root = document.documentElement;
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const setTheme = t => {
    if (t) root.dataset.theme = t; else delete root.dataset.theme;
    for (const x of document.querySelectorAll('[data-t]')) x.setAttribute('aria-pressed', x.dataset.t === t);
    store('sheet-theme', t);
  };
  for (const b of document.querySelectorAll('[data-t]')) b.onclick = () => setTheme(b.dataset.t);
  // desktop and phone side by side at the same height; on a narrow window the phone drops below.
  // phone width at the desktop's height = fw × 9/16 × 393/852 ≈ 0.26 fw, so the pair needs about 1.26 fw plus gaps.
  const fitFrames = () => {
    const av = main.clientWidth, actual = document.body.classList.contains('actual'), r = root.style;
    const fw = actual ? 1920 : av >= 1000 ? Math.min(1200, (av - 70) / 1.26) : Math.min(1200, av - 20);
    r.setProperty('--fw', fw + 'px'); r.setProperty('--s', fw / 1920); r.setProperty('--ps', actual ? 1 : fw * 9 / 16 / 852);
  };
  addEventListener('resize', fitFrames); fitFrames();
  document.getElementById('actual').onclick = e => { const on = document.body.classList.toggle('actual'); e.target.setAttribute('aria-pressed', on); fitFrames(); };
  setTheme(store('sheet-theme') ?? '');
});
