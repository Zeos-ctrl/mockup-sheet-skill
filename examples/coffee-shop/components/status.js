// Order status — where an order is. Styles: components/status.css
// props: o (ORDER), state 'making' | 'ready'
// 'ready' is the one place the signal colour fills a surface: the order needs you now. It glows, with a slowly
// drifting bright core (the sheet's top bar has a glow switch). Text on the signal is white in both themes.
const orderStatus = (o, state = 'ready') => {
  const at = state === 'ready' ? 3 : 2, ready = state === 'ready';
  return `<section class="os ${state}">
  <p class="cap">Order ${o.no} · ${o.store}</p>
  ${title(ready ? `${o.name}, your coffee is` : `${o.name}, we’re making it`, ready ? ['Ready at', o.store] : ['Nearly', 'ready'], {size: 'l'})}
  <p class="os-p">${ready ? 'It’s on the shelf by the window, with your name on it. We keep it hot for ten minutes; after that, ask and we’ll make it again.'
    : 'Two flat whites, a filter and a bun. It’ll be on the shelf by the window at about 8:49.'}</p>
  <ol class="os-steps">${o.steps.map(([t, time], i) => `<li class="${i < at ? 'done' : ''}${i === at - 1 ? ' now' : ''}"><i></i><span class="cap">${t}</span><span class="ser">${i < at ? time : '—'}</span></li>`).join('')}</ol>
</section>`;
};
// Receipt — what was ordered and paid.
const receipt = o => `<div class="rcpt">${o.lines.map(l => `<p><span>${l.qty} × ${l.name}${l.opt ? ` · ${l.opt}` : ''}</span><span>${money(l.qty * l.price)}</span></p>`).join('')}<p class="rcpt-t"><span class="ser">Paid by card</span><b>${money(total(o.lines))}</b></p></div>`;
// the sheet's glow switch (house style: the glow is optional, so the user can compare)
afterRender(() => { const b = document.getElementById('glow'); if (b) b.onclick = () => b.setAttribute('aria-pressed', !document.body.classList.toggle('noglow')); });

demo('status', 'Order status', '<b>Orange only when it needs you.</b> While we make it, the card is plain charcoal. When it’s ready it turns orange and glows: the one thing on the screen to act on.', [
  ["orderStatus(ORDER, 'making')", `<div class="rd" style="width:760px;height:auto">${orderStatus(ORDER, 'making')}</div>`],
  ["orderStatus(ORDER, 'ready')", `<div class="rd" style="width:760px;height:auto">${orderStatus(ORDER, 'ready')}</div>`],
]);
