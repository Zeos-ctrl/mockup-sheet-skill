// System: palette, type, state strips.
add('System', 'tokens', 'Palette and type', '<b>One sentence on the idea the palette carries.</b> Where each colour came from, and what is deliberately absent.',
  `<div class="ui sys"><div class="sw">${['--paper', '--wash', '--ink', '--muted', '--rule'].map(k => `<div><i style="background:var(${k})"></i><span>${k}</span></div>`).join('')}</div>
   <div class="v-title">Serif title</div><div class="v">Serif body text, sentence case.</div><div>MONO UI LABEL</div></div>`, 'raw');
