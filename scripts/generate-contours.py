"""Generates the nautical-chart contour artwork (deterministic).

python scripts/generate-contours.py  -> public/images/brand/contours-{light,dark}.svg
"""
import math, random
random.seed(7)
W, H = 1600, 1000
def ring(cx, cy, r, phase, amp):
    pts = []
    for i in range(0, 361, 8):
        t = math.radians(i)
        rr = r + amp * (math.sin(3*t + phase) * .55 + math.sin(5*t + phase*1.7) * .3 + math.sin(2*t - phase) * .45)
        pts.append((cx + rr*math.cos(t), cy + rr*.72*math.sin(t)))
    # smooth with Catmull-Rom -> cubic bezier
    d = f"M{pts[0][0]:.0f} {pts[0][1]:.0f}"
    n = len(pts) - 1
    for i in range(n):
        p0, p1, p2, p3 = pts[i-1 if i else n-1], pts[i], pts[i+1], pts[(i+2) % n]
        c1 = (p1[0]+(p2[0]-p0[0])/6, p1[1]+(p2[1]-p0[1])/6)
        c2 = (p2[0]-(p3[0]-p1[0])/6, p2[1]-(p3[1]-p1[1])/6)
        d += f"C{c1[0]:.0f} {c1[1]:.0f} {c2[0]:.0f} {c2[1]:.0f} {p2[0]:.0f} {p2[1]:.0f}"
    return d + "Z"
paths = []
for cx, cy, n, start, step in [(1250, 180, 16, 30, 34), (260, 860, 13, 40, 36), (900, 620, 7, 20, 28)]:
    ph = random.random() * 6
    for k in range(n):
        r = start + k*step
        paths.append(ring(cx, cy, r, ph + k*.18, 10 + k*2.2))
for name, stroke, op in [("light", "#FFFFFF", .5), ("dark", "#262C5E", .55)]:
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">'
           f'<g fill="none" stroke="{stroke}" stroke-opacity="{op}" stroke-width="1" vector-effect="non-scaling-stroke">'
           + "".join(f'<path d="{p}"/>' for p in paths) + '</g></svg>')
    open(f"public/images/brand/contours-{name}.svg", "w").write(svg)
print(len(paths))
