// Screen — the frame every page sits in: an optional notice, the nav, then a scrolling body. No CSS of its own.
// props: body (html), opts {active, bag, tone ('dark' when the page opens on a charcoal section), notice (html above the nav)}
const screen = (body, {active = '', bag = 0, tone = '', notice: n = ''} = {}) => `<div class="rd">${n}${nav(active, bag, tone)}<div class="scroll">${body}</div></div>`;
