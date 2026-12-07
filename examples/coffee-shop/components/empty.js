// Empty state — White Coffee's 404 is a sand page with a centred bold title and one button; every empty state
// here follows it. Styles: components/empty.css
// props: sur (serif line), lines (title lines), text, actions (html), extra (html under, e.g. a product row)
const emptyState = (sur, lines, text, actions, extra = '') => `<section class="sec sand empty">
  ${title(sur, lines, {size: 'xl', tag: 'h1'})}
  <p class="empty-p rv" data-reveal>${text}</p>
  <div class="empty-a rv" data-reveal style="--d:200">${actions}</div>
  ${extra}
</section>`;
