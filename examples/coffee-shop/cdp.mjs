// Minimal Chrome DevTools Protocol client for checking a mock-up sheet. Node 22+ (built-in fetch and WebSocket).
// Connects to the first page of a Chromium started with --remote-debugging-port (see run-chromium.sh).
export const sleep = ms => new Promise(r => setTimeout(r, ms));

export async function connect(port = process.env.CDP_PORT || 9333){
  const pages = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).filter(t => t.type === 'page');
  const ws = new WebSocket(pages[0].webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = {};
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pending[d.id]) pending[d.id](d.result); };
  const cdp = (method, params = {}) => new Promise(r => { pending[++id] = r; ws.send(JSON.stringify({id, method, params})); });
  // evaluate an expression in the page and return its (JSON-able) value
  const ev = async expr => (await cdp('Runtime.evaluate', {expression: expr, returnByValue: true})).result.value;
  // the same, awaiting a promise (timing loops, rAF sampling)
  const pe = async expr => (await cdp('Runtime.evaluate', {expression: expr, awaitPromise: true, returnByValue: true})).result.value;
  // real mouse events at viewport coordinates
  const mouse = (type, x, y) => cdp('Input.dispatchMouseEvent', {type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1});
  // centre of an element in viewport coordinates, after scrolling it into view
  const center = sel => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({block:'center'}); const r = e.getBoundingClientRect(); return {x: r.x + r.width/2, y: r.y + r.height/2}; })()`);
  const hold = async (sel, ms) => { const c = await center(sel); await mouse('mousePressed', c.x, c.y); await sleep(ms); await mouse('mouseReleased', c.x, c.y); };
  const drag = async (fromSel, to, {holdMs = 400, steps = 12} = {}) => {      // to: selector or {x, y}
    const a = await center(fromSel), b = typeof to === 'string' ? await center(to) : to;
    await mouse('mousePressed', a.x, a.y); await sleep(holdMs);
    for (let i = 1; i <= steps; i++){ await mouse('mouseMoved', a.x + (b.x - a.x) * i / steps, a.y + (b.y - a.y) * i / steps); await sleep(16); }
    return async () => mouse('mouseReleased', b.x, b.y);                       // call to drop
  };
  // screenshot one element (page coordinates, so add the scroll offset)
  const shot = async (sel, out) => {
    await ev(`document.querySelectorAll('.topbar').forEach(t => t.style.visibility = 'hidden')`);   // the sheet's fixed bar would cover the frame
    const at = `(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({block:'start'}); const b = e.getBoundingClientRect(); return {x: b.x + scrollX, y: b.y + scrollY, width: b.width, height: b.height}; })()`;
    await ev(at); await sleep(+(process.env.SHOT_WAIT || 1500));   // let load motion and placeholders finish
    const r = await ev(at);                                       // measure after: content-visibility frames only take their real size once shown
    await sleep(100);
    const {data} = await cdp('Page.captureScreenshot', {clip: {...r, scale: 1}});
    (await import('fs')).writeFileSync(out, Buffer.from(data, 'base64'));
  };
  const theme = t => ev(`document.documentElement.dataset.theme = ${JSON.stringify(t || 'light')}`);   // the sheet's top-bar switch
  let failed = 0;
  const ok = (name, cond, info) => { failed += !cond; console.log((cond ? 'PASS ' : 'FAIL ') + name + (info !== undefined ? '  ' + JSON.stringify(info) : '')); };
  const close = () => { ws.close(); process.exit(failed ? 1 : 0); };
  return {cdp, ev, pe, mouse, center, hold, drag, shot, theme, ok, close};
}
