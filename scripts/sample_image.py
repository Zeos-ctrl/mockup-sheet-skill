#!/usr/bin/env python3
"""Sample a reference image: mean colour and noise (std dev) for a 3×3 grid of regions, plus a 4× zoomed crop of the
centre-top region so you can see the grain. Needs Pillow.

usage: sample_image.py IMAGE [ZOOM_OUT.png]
"""
import sys
from PIL import Image, ImageStat

if len(sys.argv) < 2:
    sys.exit(__doc__)
im = Image.open(sys.argv[1]).convert('RGB')
w, h = im.size
print(f'{sys.argv[1]}: {w}×{h}')
for r, row in enumerate(['top', 'middle', 'bottom']):
    for c, col in enumerate(['left', 'centre', 'right']):
        box = (c * w // 3 + w // 20, r * h // 3 + h // 20, (c + 1) * w // 3 - w // 20, (r + 1) * h // 3 - h // 20)
        s = ImageStat.Stat(im.crop(box))
        hexc = '#%02x%02x%02x' % tuple(round(x) for x in s.mean)
        print(f'  {row:>6} {col:<6} {hexc}  noise ±{sum(s.stddev) / 3:.1f}')
out = sys.argv[2] if len(sys.argv) > 2 else 'zoom.png'
z = im.crop((w // 2 - 64, h // 6 - 64, w // 2 + 64, h // 6 + 64)).resize((512, 512), Image.NEAREST)
z.save(out)
print('zoomed crop:', out, '(look at it to judge grain and texture)')
