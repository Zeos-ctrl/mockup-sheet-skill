// Screen — the page layout every site screen sits in: nav, then a scrolling body. No CSS of its own.
// props: body (html), right (passed to nav)
const screen = (body, right) => `<div class="ui">${nav(right)}<div class="scroll">${body}</div></div>`;
