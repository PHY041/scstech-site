"""Full-page screenshots of the local preview at 1440 and 390 px (Playwright, headless Chromium).

Why not Ego Lite: its page object has no viewport / emulation API (fixed window, e.g. 1290x602),
so it cannot produce 1440 / 390 captures.

Usage: python3 scripts/shoot.py [base_url] [out_dir] [filter[,filter…]]
  base_url  default http://127.0.0.1:4329   (npm run build && npx astro preview --port 4329)
  out_dir   default ../_source/shots/v2-build
The live form endpoint (formsubmit.co) is blocked, so nothing can reach the client inbox.
Tall pages are captured as viewport slices and stitched (full-page capture hits the GPU surface limit)."""
import io
import os
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:4329'
OUT = sys.argv[2] if len(sys.argv) > 2 else '../_source/shots/v2-build'
FILT = [f for f in (sys.argv[3] if len(sys.argv) > 3 else '').split(',') if f]
EN = ['', 'products/', 'products/manure-belts/', 'products/manure-belts/pp/', 'products/manure-belts/pvc/',
      'products/manure-belts/rubber/', 'products/manure-belts/lateral/', 'products/manure-belts/inclined/',
      'products/egg-belts/', 'products/ultrasonic-welder/', 'products/accessories/', 'solutions/layer-cages/',
      'solutions/broiler-breeder/', 'solutions/belt-calculator/', 'quality/', 'faq/', 'about/', 'contact/',
      'privacy/', 'credits/', '404-check/']
ZH = ['', 'products/manure-belts/pp/', 'contact/']
VIEWS = {
    '1440': dict(viewport={'width': 1440, 'height': 900}),
    '390': dict(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=1),
}
os.makedirs(OUT, exist_ok=True)


def stitch(pg, path, vh):
    """Scroll through the page in viewport steps and paste each capture at its scroll offset."""
    height = pg.evaluate('document.documentElement.scrollHeight')
    width = pg.evaluate('window.innerWidth')
    canvas = Image.new('RGB', (width, height), (13, 15, 18))
    y = 0
    while y < height:
        pg.evaluate(f'window.__lenis ? window.__lenis.scrollTo({y}, {{immediate: true, force: true}}) : window.scrollTo(0, {y})')
        pg.wait_for_timeout(450)
        actual = pg.evaluate('window.scrollY')
        if y == vh:
            pg.add_style_tag(content='.hdr,.mbar,.hdr__progress{visibility:hidden!important}')
        img = Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
        canvas.paste(img, (0, int(actual)))
        y += vh
        height = pg.evaluate('document.documentElement.scrollHeight')
        if canvas.height < height:
            grown = Image.new('RGB', (width, height), (13, 15, 18))
            grown.paste(canvas, (0, 0))
            canvas = grown
    canvas.save(path, optimize=True)


def warm(pg):
    """Scroll once to the bottom so lazy media and scroll-triggered reveals have run, then return to top."""
    h = pg.evaluate('document.documentElement.scrollHeight')
    y = 0
    while y < h:
        y += 700
        pg.evaluate(f'window.__lenis ? window.__lenis.scrollTo({y}, {{immediate: true, force: true}}) : window.scrollTo(0, {y})')
        pg.wait_for_timeout(90)
        h = pg.evaluate('document.documentElement.scrollHeight')
    pg.wait_for_timeout(700)
    pg.evaluate('window.__lenis ? window.__lenis.scrollTo(0, {immediate: true, force: true}) : window.scrollTo(0, 0)')
    pg.wait_for_timeout(1200)


errors = []
jobs = [('en', p) for p in EN] + [('zh', p) for p in ZH]
with sync_playwright() as p:
    browser = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for vname, opts in VIEWS.items():
        ctx = browser.new_context(**opts)
        ctx.route('**/formsubmit.co/**', lambda r: r.abort())
        for lang, path in jobs:
            slug = path.strip('/').replace('/', '_') or 'home'
            name = f'{lang}-{slug}-{vname}.png'
            if FILT and not any(f in name for f in FILT):
                continue
            url = f"{BASE}/{'zh/' if lang == 'zh' else ''}{path}"
            pg = ctx.new_page()
            pg.on('pageerror', lambda e, u=url: errors.append(f'{u}: {e}'))
            pg.on('console', lambda m, u=url: errors.append(f'{u}: console.{m.type}: {m.text}') if m.type == 'error' else None)
            pg.goto(url, wait_until='networkidle')
            pg.wait_for_timeout(1500)
            warm(pg)
            stitch(pg, os.path.join(OUT, name), opts['viewport']['height'])
            pg.close()
            print('shot', name, flush=True)
        ctx.close()
    browser.close()
print('ERRORS', len(errors))
for e in errors[:60]:
    print(e)
