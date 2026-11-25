#!/usr/bin/env python3
"""Decompose websites into their visual system from their real HTML and CSS.

usage: extract_style.py URL [URL ...]

Prints, per site: title, fonts (font-family and @font-face), colours by frequency, font sizes, letter-spacing,
text-transform, grid templates, CSS custom properties, and the visible text. Standard library only.
"""
import html
import re
import sys
import urllib.request
from collections import Counter
from urllib.parse import urljoin

UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36'


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read().decode('utf-8', 'ignore')


def top(counter, n):
    return ', '.join(f'{v} ×{c}' for v, c in counter.most_common(n)) or '—'


def site(url):
    page = get(url)
    css = '\n'.join(re.findall(r'<style[^>]*>(.*?)</style>', page, re.S))
    hrefs = re.findall(r'<link[^>]+href="([^"]+\.css[^"]*)"', page) + re.findall(r'href="([^"]+\.css[^"]*)"[^>]*rel="stylesheet"', page)
    for href in dict.fromkeys(hrefs):
        try:
            css += '\n' + get(urljoin(url, html.unescape(href)))
        except Exception as e:  # one broken stylesheet shouldn't stop the report
            print(f'  (could not fetch {href}: {e})')
    both = page + css
    print(f'\n===== {url}')
    print('title:', (re.findall(r'<title>(.*?)</title>', page, re.S) or ['—'])[0].strip())
    print('stylesheets:', len(hrefs), '· css bytes:', len(css))
    print('font-family:', top(Counter(m.strip() for m in re.findall(r'font-family:\s*([^;}"]+)', both)), 8))
    print('@font-face:', '; '.join(dict.fromkeys(re.findall(r'@font-face\s*\{([^}]*)\}', css)))[:600] or '—')
    print('colours:', top(Counter(c.lower() for c in re.findall(r'#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\([^)]+\)|hsla?\([^)]+\)', both)), 25))
    print('font-size:', top(Counter(re.findall(r'font-size:\s*([^;}]+)', both)), 15))
    print('line-height:', top(Counter(re.findall(r'line-height:\s*([^;}]+)', both)), 10))
    print('letter-spacing:', top(Counter(re.findall(r'letter-spacing:\s*([^;}]+)', both)), 8))
    print('text-transform:', top(Counter(re.findall(r'text-transform:\s*([^;}]+)', both)), 5))
    print('grid-template-columns:', top(Counter(re.findall(r'grid-template-columns:\s*([^;}]+)', both)), 10))
    props = [f'{k}: {v.strip()}' for k, v in re.findall(r'(--[\w-]+)\s*:\s*([^;}]{1,40})', css)]
    print('custom properties:', top(Counter(props), 30))
    body = re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>', '', page, flags=re.S)
    text = [t.strip() for t in html.unescape(re.sub(r'<[^>]+>', '\n', body)).split('\n') if t.strip()]
    print('visible text:', ' | '.join(text[:120]))


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for u in sys.argv[1:]:
        try:
            site(u)
        except Exception as e:
            print(f'\n===== {u}\n  failed: {e}')
