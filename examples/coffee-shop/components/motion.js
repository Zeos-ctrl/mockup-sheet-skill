// Motion — the scroll feel of White Coffee, without libraries. Styles: components/motion.css
// White uses Lenis (smooth wheel scrolling with a lerp), images that scale down into their frame as they appear,
// text that fades and rises in, parallax on the collage, a marquee playlist and a draggable store strip.
//
//   data-reveal   gets .go when it comes into view and loses it when it leaves, so motion replays (house style)
//   .zoom         its child scales from 1.18 to 1 on reveal (White's "is-scale-down")
//   .rv           fades and rises 40px on reveal (White's "is-opacity is-transform")
//   data-speed    parallax: moves by (distance from the centre of the view) × speed, as you scroll
//   .strip        drag sideways with the mouse
// Each frame's .scroll gets the smooth wheel; smoothTo(el, y) scrolls one programmatically (used for the GIF).
const motionOK = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;

const reveal = (root = document) => {
  reveal.io ??= new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('go', e.isIntersecting)), {threshold: .12});
  root.querySelectorAll('[data-reveal]').forEach(el => reveal.io.observe(el));
};

const parallax = sc => {
  const cr = sc.getBoundingClientRect(), k = cr.height / sc.clientHeight || 1;   // screen px per frame px (frames are scaled)
  for (const el of sc.querySelectorAll('[data-speed]')) {
    const r = el.parentElement.getBoundingClientRect();
    const d = ((r.top + r.height / 2) - (cr.top + cr.height / 2)) / k;
    el.style.translate = `0 ${(d * +el.dataset.speed).toFixed(1)}px`;
  }
};

const smooth = sc => {
  if (sc._smooth) return;
  const st = sc._smooth = {target: sc.scrollTop, cur: sc.scrollTop, raf: 0};
  const max = () => sc.scrollHeight - sc.clientHeight;
  const step = () => {
    st.cur += (st.target - st.cur) * .09;                       // White's Lenis feel: a soft lerp
    if (Math.abs(st.target - st.cur) < .4) st.cur = st.target;
    sc.scrollTop = st.cur; parallax(sc);
    st.raf = st.cur !== st.target ? requestAnimationFrame(step) : 0;
  };
  st.go = y => { st.target = Math.max(0, Math.min(max(), y)); if (!st.raf) st.raf = requestAnimationFrame(step); };
  sc.addEventListener('wheel', e => { if (!motionOK()) return; e.preventDefault(); st.go(st.target + e.deltaY); }, {passive: false});
  sc.addEventListener('scroll', () => { if (!st.raf) { st.target = st.cur = sc.scrollTop; parallax(sc); } }, {passive: true});
  parallax(sc);
};
const smoothTo = (sc, y) => { smooth(sc); sc._smooth.go(y); };

// drag-to-scroll for the store strip
document.addEventListener('pointerdown', e => {
  const s = e.target.closest('.strip'); if (!s) return;
  const x0 = e.clientX, l0 = s.scrollLeft, k = s.getBoundingClientRect().width / s.clientWidth || 1;
  s.classList.add('dragging');
  const mv = ev => { s.scrollLeft = l0 - (ev.clientX - x0) / k; };
  const up = () => { s.classList.remove('dragging'); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up);
});

afterRender(() => { reveal(); document.querySelectorAll('.win .scroll').forEach(smooth); });
