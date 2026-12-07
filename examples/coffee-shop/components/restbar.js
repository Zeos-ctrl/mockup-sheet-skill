// Rest bar — 30 hairline ticks, one per day since roasting. Styles: components/restbar.css
// props: day (number), opts.big (adds the zone legend and a plain sentence)
// states: resting (days 1–7: not for sale yet), at its best (8–21), still good (22–30)
// Motion: on reveal, the lit ticks come on left to right.
const restPhase = d => d <= 7 ? 'resting' : d <= 21 ? 'at its best' : 'still good';
const restSentence = d => d <= 7 ? `Day ${d}. Still resting; it opens up on day 8.`
  : d <= 21 ? `Day ${d} of 30. At its best until day 21.` : `Day ${d} of 30. Past its best, still good to day 30.`;

const restbar = (day, {big = false} = {}) => {
  const ticks = Array.from({length: 30}, (_, i) => {
    const n = i + 1;
    return `<i class="${n <= 7 ? 'r' : n <= 21 ? 'b' : 'o'}${n <= day ? ' on' : ''}${n === day ? ' now' : ''}" style="--i:${i}"></i>`;
  }).join('');
  return `<div class="rb${big ? ' big' : ''}" data-reveal role="img" aria-label="${restSentence(day)}">
    <div class="rb-t">${ticks}</div>
    ${big ? `<div class="rb-leg cap"><span>Resting</span><span>At its best</span><span>Still good</span></div><p class="rb-say">${restSentence(day)}</p>` : ''}
  </div>`;
};

demo('restbar', 'Rest bar', '<b>One hairline per day since roasting.</b> The first week is resting and can’t be bought yet; days 8 to 21 are its best. Thin enough to sit under a product name without shouting.', [
  ['restbar(4)', `<div class="rd" style="width:300px;height:auto;padding:12px">${restbar(4)}</div>`],
  ['restbar(12)', `<div class="rd" style="width:300px;height:auto;padding:12px">${restbar(12)}</div>`],
  ['restbar(27)', `<div class="rd" style="width:300px;height:auto;padding:12px">${restbar(27)}</div>`],
  ['restbar(12, {big: true})', `<div class="rd" style="width:480px;height:auto;padding:12px">${restbar(12, {big: true})}</div>`],
]);
