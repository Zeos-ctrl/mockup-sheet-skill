// Title — White Coffee's section heading: a small serif line, then a huge bold uppercase title whose lines rise in.
// Styles: components/title.css
// props: sur (serif line, may be ''), lines (array of strings), opts {size: 'xl' | 'l' | 'md', align: 'center' | 'left', tag}
const title = (sur, lines, {size = 'l', align = 'center', tag = 'h2'} = {}) => `<div class="tt ${size} ${align}" data-reveal>
  ${sur ? `<p class="tt-sur">${sur}</p>` : ''}<${tag} class="tt-h">${lines.map((l, i) => `<span class="tt-l"><span style="--i:${i}">${l}</span></span>`).join('')}</${tag}>
</div>`;

demo('title', 'Title', '<b>The serif line is the person; the bold caps are the shop.</b> Straight from White Coffee (“We are White” over COFFEE ROASTED IN PARIS). Lines rise in one after another as the title scrolls into view.', [
  ["title('We are Rest Days', ['Roasted,', 'then rested'], {size: 'md'})", `<div class="rd" style="width:900px;height:auto;padding:40px 0">${title('We are Rest Days', ['Roasted,', 'then rested'], {size: 'md'})}</div>`],
]);
