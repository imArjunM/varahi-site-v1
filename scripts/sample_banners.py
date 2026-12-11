"""Render on-brand sample advertisement banners (desktop 1920x800, mobile 1080x1350)."""
import base64, pathlib, sys
import cv2, numpy as np
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(sys.argv[1])
FS = ROOT / "node_modules/@fontsource"
IMG = ROOT / "public/images"

def b64(p): return base64.b64encode(p.read_bytes()).decode()
fonts = "".join(
    f"@font-face{{font-family:'{fam}';font-style:{style};font-weight:{w};src:url(data:font/woff2;base64,{b64(FS/pkg/'files'/f'{pkg}-latin-{w}-{style}.woff2')}) format('woff2')}}"
    for fam, pkg, w, style in [("Playfair Display","playfair-display",500,"normal"),("Playfair Display","playfair-display",500,"italic"),("DM Sans","dm-sans",400,"normal"),("DM Sans","dm-sans",500,"normal"),("DM Mono","dm-mono",400,"normal")]
)
img = {n: f"data:image/webp;base64,{b64(IMG/f'image-{n}.webp')}" for n in range(1, 6)}

ADS = [
    dict(bg="#542d35", ink="#f7f3eb", accent="#d9b26a", photo=img[4], kicker="Wedding season 2027",
         title="Kalyana maalai,<br><em>made to measure.</em>", sub="Rose &amp; jasmine wedding garlands, handcrafted for your muhurtham.",
         price="From $145", cta="Book your garlands", foot="Farmington Hills · Prosper · Columbus", badge=None),
    dict(bg="#e8dcce", ink="#542d35", accent="#b58b55", photo=img[3], kicker="Thai Pongal · January 15",
         title="Festival flowers,<br><em>ready early.</em>", sub="Marigold torans, fresh jasmine and pooja offering sets.",
         price="Offering sets from $24", cta="Pre-order now", foot="Delivered fresh the morning before", badge="Order by<br><b>Jan 10</b>"),
    dict(bg="#34382d", ink="#f7f3eb", accent="#d9b26a", photo=img[2], kicker="Wholesale across the USA",
         title="Temple &amp; event flowers,<br><em>in abundance.</em>", sub="Standing weekly orders for temples, caterers and event planners.",
         price="Call +1 (947) 302-5736", cta="Get a wholesale quote", foot="Traditionally sourced from South Tamil Nadu", badge=None),
]

CSS = """
*{box-sizing:border-box;margin:0}
body{width:%(w)dpx;height:%(h)dpx;overflow:hidden;font-family:'DM Sans'}
.ad{position:relative;width:100%%;height:100%%;background:%(bg)s;color:%(ink)s;display:flex;overflow:hidden}
.photo{position:absolute;background:url(%(photo)s) center/cover}
.copy{position:relative;z-index:2;display:flex;flex-direction:column;justify-content:center}
.kicker{font-family:'DM Mono';text-transform:uppercase;letter-spacing:.2em;color:%(accent)s;display:flex;align-items:center;gap:18px}
.kicker:before{content:'';width:56px;height:1.5px;background:%(accent)s}
h1{font-family:'Playfair Display';font-weight:500;letter-spacing:-.045em;line-height:.95}
h1 em{font-style:italic}
.sub{opacity:.85;line-height:1.55}
.row{display:flex;align-items:center;flex-wrap:wrap}
.price{font-family:'Playfair Display';font-style:italic;color:%(accent)s}
.cta{background:%(ink)s;color:%(bg)s;font-weight:500;letter-spacing:.03em;display:inline-flex;align-items:center;gap:16px}
.foot{font-family:'DM Mono';text-transform:uppercase;letter-spacing:.14em;opacity:.7}
.badge{position:absolute;z-index:3;border-radius:50%%;background:%(accent)s;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font-family:'DM Mono';text-transform:uppercase;letter-spacing:.1em;line-height:1.3;box-shadow:0 0 0 8px rgba(255,255,255,.35)}
.badge b{display:block;font-family:'Playfair Display';font-weight:500;letter-spacing:-.02em;text-transform:none}
.frame{position:absolute;border:1.5px solid %(accent)s;opacity:.55;pointer-events:none;z-index:4}
.lotus{color:%(accent)s}
"""
DESKTOP = """
.photo{right:0;top:0;bottom:0;width:58%%;-webkit-mask:linear-gradient(90deg,transparent 0,#000 30%%);mask:linear-gradient(90deg,transparent 0,#000 30%%)}
.copy{padding:0 0 0 150px;width:56%%;gap:30px}
.kicker{font-size:20px}
h1{font-size:112px}
.sub{font-size:26px;max-width:640px}
.row{gap:36px;margin-top:10px}
.price{font-size:34px}
.cta{font-size:22px;padding:24px 34px}
.foot{font-size:15px;margin-top:14px}
.badge{width:200px;height:200px;right:170px;top:110px;font-size:17px}
.badge b{font-size:46px}
.frame{inset:28px}
"""
MOBILE = """
.ad{flex-direction:column}
.photo{left:0;right:0;top:0;height:46%%;-webkit-mask:linear-gradient(180deg,#000 62%%,transparent);mask:linear-gradient(180deg,#000 62%%,transparent)}
.copy{padding:0 80px 90px;margin-top:auto;gap:26px;height:62%%;justify-content:flex-end}
.kicker{font-size:22px}
h1{font-size:104px}
.sub{font-size:30px}
.row{gap:30px;margin-top:6px}
.price{font-size:36px}
.cta{font-size:26px;padding:26px 36px}
.foot{font-size:17px;margin-top:10px}
.badge{width:210px;height:210px;right:70px;top:70px;font-size:19px}
.badge b{font-size:50px}
.frame{inset:34px}
"""
ARROW = "<svg width='26' height='26' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8'><path d='M5 12h14M13 6l6 6-6 6'/></svg>"

def html(ad, w, h, layout):
    badge = f"<div class='badge'><span>{ad['badge']}</span></div>" if ad["badge"] else ""
    return f"""<html><head><style>{fonts}{CSS % dict(ad, w=w, h=h)}{layout % {}}</style></head><body>
<div class='ad'><div class='photo'></div>{badge}<div class='frame'></div>
<div class='copy'><p class='kicker'>{ad['kicker']}</p><h1>{ad['title']}</h1><p class='sub'>{ad['sub']}</p>
<div class='row'><span class='cta'>{ad['cta']} {ARROW}</span><span class='price'>{ad['price']}</span></div>
<p class='foot'>{ad['foot']}</p></div></div></body></html>"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for i, ad in enumerate(ADS, 1):
        for kind, (w, h, layout) in {"desktop": (1920, 800, DESKTOP), "mobile": (1080, 1350, MOBILE)}.items():
            pg = b.new_page(viewport={"width": w, "height": h})
            pg.set_content(html(ad, w, h, layout)); pg.wait_for_timeout(300)
            png = pg.screenshot(type="png")
            arr = cv2.imdecode(np.frombuffer(png, np.uint8), cv2.IMREAD_COLOR)
            out = ROOT / f"public/banners/sample-{i}-{kind}.webp"
            cv2.imwrite(str(out), arr, [cv2.IMWRITE_WEBP_QUALITY, 86])
            pg.close()
    b.close()
print("ok")
