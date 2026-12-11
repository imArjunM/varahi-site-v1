"""Generate temple pattern SVGs as CSS data URIs (printed as CSS custom properties)."""
import math
from urllib.parse import quote

def uri(svg):
    svg = " ".join(svg.split())
    return 'url("data:image/svg+xml,' + quote(svg, safe=" =:/;,'().-") .replace('"', "'") + '")'

def gopuram_path(cx, base, tiers, th, ground):
    d = []; w = base; y = ground - th * 1.6
    d.append(f"M{cx-w/2:.1f},{ground} V{y:.1f} H{cx+w/2:.1f} V{ground}")
    dw = 7
    d.append(f"M{cx-dw/2:.1f},{ground} V{ground-th*0.9:.1f} Q{cx:.1f},{ground-th*1.35:.1f} {cx+dw/2:.1f},{ground-th*0.9:.1f} V{ground}")
    for i in range(tiers):
        top = w * 0.84
        d.append(f"M{cx-w/2:.1f},{y:.1f} L{cx-top/2:.1f},{y-th:.1f} H{cx+top/2:.1f} L{cx+w/2:.1f},{y:.1f}")
        y -= th; w = top
    r = th * 1.2
    d.append(f"M{cx-w/2-2:.1f},{y:.1f} Q{cx:.1f},{y-r*1.9:.1f} {cx+w/2+2:.1f},{y:.1f}")
    kal = y - r * 1.1
    return " ".join(d), kal, w

# 1. Gopuram tile for burgundy sections (gold lines, very faint)
gp, kal, w = gopuram_path(70, 46, 5, 9, 104)
gopuram = f"""<svg xmlns='http://www.w3.org/2000/svg' width='140' height='112' viewBox='0 0 140 112'>
<g fill='none' stroke='#b58b55' stroke-width='1' stroke-linejoin='round'><path d='{gp}'/>
<path d='M{70-w*0.3:.1f},{kal+4:.1f} v-6 M70,{kal+2:.1f} v-8 M{70+w*0.3:.1f},{kal+4:.1f} v-6'/></g>
<g fill='#b58b55'><circle cx='{70-w*0.3:.1f}' cy='{kal-3:.1f}' r='1.4'/><circle cx='70' cy='{kal-7:.1f}' r='1.6'/><circle cx='{70+w*0.3:.1f}' cy='{kal-3:.1f}' r='1.4'/>
<circle cx='0' cy='56' r='1.4'/><circle cx='140' cy='56' r='1.4'/><circle cx='0' cy='0' r='1'/><circle cx='140' cy='0' r='1'/></g></svg>"""

# 2. Jali (stone lattice) tile — interlocking circles with a lotus centre
jali = """<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'>
<g fill='none' stroke='#b58b55' stroke-width='.9'>
<circle cx='0' cy='0' r='28'/><circle cx='56' cy='0' r='28'/><circle cx='0' cy='56' r='28'/><circle cx='56' cy='56' r='28'/><circle cx='28' cy='28' r='28'/>
<path d='M28 20 C31 24 31 28 28 32 C25 28 25 24 28 20 Z M20 28 C24 25 28 25 32 28 C28 31 24 31 20 28 Z'/></g></svg>"""

# 3. Mandala (temple ceiling) for page heroes
petals = []
for ring, (r0, r1, n, wid) in enumerate([(40, 70, 12, .22), (78, 112, 16, .16), (120, 156, 24, .11), (166, 196, 32, .08)]):
    for k in range(n):
        a = 2 * math.pi * k / n + (math.pi / n if ring % 2 else 0)
        x0, y0 = 200 + r0 * math.cos(a), 200 + r0 * math.sin(a)
        x1, y1 = 200 + r1 * math.cos(a), 200 + r1 * math.sin(a)
        cl, cr = a - wid, a + wid
        rm = (r0 + r1) / 2
        petals.append(f"M{x0:.1f},{y0:.1f} Q{200+rm*math.cos(cl):.1f},{200+rm*math.sin(cl):.1f} {x1:.1f},{y1:.1f} Q{200+rm*math.cos(cr):.1f},{200+rm*math.sin(cr):.1f} {x0:.1f},{y0:.1f}")
dots = "".join(f"<circle cx='{200+204*math.cos(2*math.pi*k/48):.1f}' cy='{200+204*math.sin(2*math.pi*k/48):.1f}' r='1.8'/>" for k in range(48))
mandala = f"""<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'>
<g fill='none' stroke='#b58b55' stroke-width='1'><circle cx='200' cy='200' r='30'/><circle cx='200' cy='200' r='74'/><circle cx='200' cy='200' r='116'/><circle cx='200' cy='200' r='161'/><circle cx='200' cy='200' r='198'/>
<path d='{" ".join(petals)}'/></g><g fill='#b58b55'>{dots}<circle cx='200' cy='200' r='6'/></g></svg>"""

# 4. Temple frieze strip — gopurams alternating with pillared mandapam bays
parts = []
for i, (cx, tiers) in enumerate([(30, 3), (90, 4), (150, 3)]):
    p, kal, w = gopuram_path(cx, 30, tiers, 5, 40)
    parts.append(p)
    parts.append(f"M{cx},{kal+2:.1f} v-5")
for x in (54, 66, 114, 126):
    parts.append(f"M{x},40 V26 M{x-2},26 H{x+2}")
parts.append("M0,40.5 H180 M0,26 H6 M54,26 H66 M114,26 H126 M174,26 H180")
frieze = f"""<svg xmlns='http://www.w3.org/2000/svg' width='180' height='42' viewBox='0 0 180 42'>
<g fill='none' stroke='#b58b55' stroke-width='1' stroke-linejoin='round'><path d='{" ".join(parts)}'/></g></svg>"""

# 5. Temple-border trim (like a silk saree border): triangles + dots
trim = """<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8' viewBox='0 0 16 8'>
<path d='M0 0 L8 6 L16 0 Z' fill='#b58b55' opacity='.85'/><circle cx='8' cy='1.6' r='1' fill='#542d35'/></svg>"""

for name, svg in [("gopuram", gopuram), ("jali", jali), ("mandala", mandala), ("frieze", frieze), ("trim", trim)]:
    print(f"  --pattern-{name}: {uri(svg)};")
