// Photo — a black-and-white photograph, as on the reference. Styles: components/photo.css
// props: name (file in photos/, not committed: run fetch-photos.sh), opts {ratio ('4/5'), speed (parallax), zoom (scale-down reveal), cls}
// Without the file it shows a plain wash panel, so the sheet still works from a fresh clone.
const photo = (name, {ratio = '4/5', speed = 0, zoom = true, cls = ''} = {}) =>
  `<figure class="photo ${zoom ? 'zoom ' : ''}${cls}" style="aspect-ratio:${ratio}" ${zoom ? 'data-reveal' : ''}><div class="photo-in"${speed ? ` data-speed="${speed}"` : ''} style="background-image:url(photos/${name}.jpg)"></div></figure>`;
