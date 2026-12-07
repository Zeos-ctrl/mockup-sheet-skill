// System: palette, type, state strips.
add('System', 'tokens', 'Palette and type', '<b>One sentence on the idea the palette carries.</b> Where each colour came from, and what is deliberately absent.',
  `<div class="ui sys"><div class="sw">${['--paper', '--wash', '--card', '--ink', '--muted', '--rule', '--dark', '--accent', '--signal'].map(k => `<div><i style="background:var(${k})"></i><span>${k}</span></div>`).join('')}</div>
   <div class="display" style="--ts:72px">Display title</div><div class="v-title">Second voice</div><div class="v">Body text, sentence case.</div><div class="label">Label</div></div>`, 'raw');
