// Notice — a thin bar for something that needs you, above the nav on every page. Styles: components/notice.css
// Outlined (house style): a signal border all round, a clear background, text in the signal colour.
// props: text, action (link label)
const notice = (text, action = '') => `<div class="notice" role="status"><span class="notice-dot" aria-hidden="true"></span><span>${text}</span>${action ? `<a href="#status" class="cap">${action} →</a>` : ''}</div>`;
