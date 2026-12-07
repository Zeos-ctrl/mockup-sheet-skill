// Order ahead — the menu and the order being built. Styles: components/order.css
// menuRow(item, qty): a line on the menu with a circled + (or a − n + counter once added)
// menuCols(menu, qtys): the menu in columns. orderSum(o): the order, pickup time and pay button, in an outlined box.
// Behaviour: + adds one; − at 1 takes it off again. Delegated, so it works in every frame.
const stepper = q => q ? `<span class="step"><button aria-label="One less">−</button><b>${q}</b><button aria-label="One more">+</button></span>`
  : `<button class="step-add" aria-label="Add">+</button>`;
const menuRow = (it, q = 0) => `<div class="mrow"><div><h3>${it.name}</h3><p>${it.desc}</p></div><span class="mrow-p">${money(it.price)}</span>${stepper(q)}</div>`;
const menuCols = (menu, qtys = {}) => `<div class="mcols">${menu.map(g => `<section class="mgrp"><h2 class="cap">${g.grp}</h2>${g.items.map(it => menuRow(it, qtys[it.id])).join('')}</section>`).join('')}</div>`;
document.addEventListener('click', e => {
  const b = e.target.closest('.step-add, .step>button'); if (!b) return;
  const host = b.closest('.step') ?? b, q = +(host.querySelector?.('b')?.textContent ?? 0) + (b.matches('[aria-label="One less"]') ? -1 : 1);
  host.outerHTML = stepper(q);
});

const orderSum = o => `<aside class="osum">
  <p class="cap">Your order · ${o.store}</p>
  <div class="osum-l">${o.lines.map(l => `<p><span>${l.qty} × ${l.name}${l.opt ? ` <i>· ${l.opt}</i>` : ''}</span><span>${money(l.qty * l.price)}</span></p>`).join('')}</div>
  <div class="osum-g"><span class="cap">Pick up at</span>${seg('Pickup time', ['!8:45', '8:50', '8:55', '9:00', '9:05', '9:10'], 1)}</div>
  <label class="osum-g"><span class="cap">Name on the cup</span><input class="field" value="${o.name}"></label>
  <div class="osum-t"><span class="ser">Total</span><b>${money(total(o.lines))}</b></div>
  <button class="btn solid big wide">Pay and place order</button>
  <p class="osum-n">We start making it four minutes before ${o.slot}. It’ll be on the shelf by the window, with your name on it.</p>
</aside>`;
