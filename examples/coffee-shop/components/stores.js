// Store feature — one café on the Stores page: a big photo that settles in, and the facts beside it, alternating
// sides down the page. Styles: components/stores.css
// props: s (STORES entry), i (index: odd ones flip)
// "Right now" is a wait in minutes with ten hairlines, not a colour: being busy doesn't need you.
const busy = n => `<span class="busy" role="img" aria-label="${n} out of 10 busy">${Array.from({length: 10}, (_, i) => `<i${i < n ? ' class="on"' : ''}></i>`).join('')}</span>`;
const storeFeature = (s, i) => `<article class="sfeat${i % 2 ? ' flip' : ''}">
  ${photo(s.photo, {ratio: '5/4', speed: -.06})}
  <div class="sfeat-b">
    ${title(s.addr + ',', [s.name], {size: 'md', align: 'left'})}
    <p class="sfeat-room rv" data-reveal>${s.room}</p>
    <dl>${s.hours.map(([d, h]) => `<div><dt class="cap">${d}</dt><dd>${h}</dd></div>`).join('')}</dl>
    <p class="sfeat-now"><span class="cap">Right now</span>${busy(s.busy)}<span class="ser">${s.now}</span></p>
    <div class="sfeat-a"><a class="btn solid" href="#order">Order here</a><a class="btn">Directions</a></div>
  </div>
</article>`;
