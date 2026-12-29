# Makes the brick walls and the app icons when the site is published, so no picture files need to be kept.
import random, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

os.makedirs('img', exist_ok=True)

def wall(name, mortar, base, vary, grain, chips=None, bw=120, bh=48, gap=5):
    rnd = random.Random(name)
    W, H = bw * 3, bh * 6
    im = Image.new('RGB', (W, H), mortar)
    d = ImageDraw.Draw(im)
    for r in range(6):
        for c in range(-1, 4):
            x = c * bw + (bw // 2 if r % 2 else 0)
            y = r * bh
            v = rnd.randint(-vary, vary)
            col = tuple(max(0, min(255, b + v)) for b in base)
            pts = []
            x0, y0, x1, y1 = x + gap / 2, y + gap / 2, x + bw - gap / 2, y + bh - gap / 2
            j = lambda: rnd.uniform(-1.4, 1.4)
            for i in range(9): pts.append((x0 + (x1 - x0) * i / 8, y0 + j()))
            for i in range(1, 4): pts.append((x1 + j(), y0 + (y1 - y0) * i / 4))
            for i in range(8, -1, -1): pts.append((x0 + (x1 - x0) * i / 8, y1 + j()))
            for i in range(3, 0, -1): pts.append((x0 + j(), y0 + (y1 - y0) * i / 4))
            # the same brick is drawn again one tile over, so the wall repeats without a seam
            for dx in (-W, 0, W):
                d.polygon([(px + dx, py) for px, py in pts], fill=col)
                d.line([(x0 + dx + 3, y0 + 1), (x1 + dx - 3, y0 + 1)], fill=tuple(min(255, k + 14) for k in col), width=2)
                d.line([(x0 + dx + 3, y1 - 1), (x1 + dx - 3, y1 - 1)], fill=tuple(max(0, k - 22) for k in col), width=2)
    px = im.load()
    for y in range(H):
        for x in range(W):
            n = rnd.randint(-grain, grain)
            px[x, y] = tuple(max(0, min(255, k + n)) for k in px[x, y])
    if chips:
        for _ in range(26):
            cx, cy, rad = rnd.randrange(12, W - 12), rnd.randrange(12, H - 12), rnd.randint(2, 9)
            d.polygon([(cx + rnd.uniform(-rad, rad), cy + rnd.uniform(-rad, rad)) for _ in range(7)], fill=chips)
    im.filter(ImageFilter.GaussianBlur(0.4)).save(f'img/{name}.webp', quality=58, method=6)

wall('red', (20, 9, 7), (96, 40, 31), 20, 13)
wall('black', (5, 5, 5), (31, 28, 26), 8, 7)
wall('white', (214, 210, 202), (243, 241, 236), 4, 3)

def icon(size, pad, name):
    s = 1024
    im = Image.new('RGB', (s, s), (110, 42, 34))
    d = ImageDraw.Draw(im)
    m = int(s * pad)
    a = (s - 2 * m) / 3
    for r in range(3):
        off = a / 2 if r % 2 else 0
        for c in range(-1, 3):
            x0, x1 = m + c * a + off + 14, m + (c + 1) * a + off - 14
            x0, x1 = max(m, x0), min(s - m, x1)
            if x1 - x0 < 40: continue
            y0 = m + r * a + 14
            d.rounded_rectangle([x0, y0, x1, y0 + a - 28], 18, fill=(246, 244, 239))
    d.line([(s * .27, s * .53), (s * .44, s * .70), (s * .75, s * .33)], fill=(20, 17, 16), width=int(s * .085), joint='curve')
    im.resize((size, size), Image.LANCZOS).save(f'img/{name}.png')

icon(192, .13, 'icon-192'); icon(512, .13, 'icon-512'); icon(512, .22, 'icon-mask')
