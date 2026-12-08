# C "Crochet" : le j minuscule dont le point est l'oeillet d'un crochet de grue / de webhook.
from geo import *
import sys, math
OUT=sys.argv[1]
def hook(axis, ytop, w, Ro, cy, tip_up, bevel, eye_r, eye_hole, eye_gap, connect=False):
    """stem centred on 'axis' (x), from below the eye to bowl; bowl centre cy, outer radius Ro (bowl curves left).
    tip rises tip_up above cy, cut at 45deg (inner side higher -> bevel)"""
    sx = axis - w/2; cx = sx + w - Ro; Ri = Ro - w
    ey = ytop + eye_r
    stem_top = ey + eye_r + eye_gap if not connect else ey
    xl = cx-Ro; xr = cx-Ri
    d = (f"M{f(sx)} {f(stem_top)}H{f(sx+w)}V{f(cy)}A{f(Ro)} {f(Ro)} 0 0 1 {f(xl)} {f(cy)}"
         f"V{f(cy-tip_up)}L{f(xr)} {f(cy-tip_up-bevel)}V{f(cy)}A{f(Ri)} {f(Ri)} 0 0 0 {f(sx)} {f(cy)}Z")
    # eye ring (outer cw, hole ccw for nonzero)
    d += circle(axis, ey, eye_r) + circle(axis, ey, eye_hole, ccw=True)
    return d
V = {
 "v1": dict(w=40, Ro=60, tip_up=24, bevel=20, eye_r=30, eye_hole=12, eye_gap=12),
 "v2": dict(w=44, Ro=64, tip_up=30, bevel=24, eye_r=34, eye_hole=14, eye_gap=0, connect=True),
 "v3": dict(w=44, Ro=66, tip_up=36, bevel=0,  eye_r=30, eye_hole=12, eye_gap=14),
}
for n,p in V.items():
    H = 196; ytop = (256-H)/2
    cy = ytop + H - p['Ro']
    # horizontal centring of bbox: x from cx-Ro to max(sx+w, axis+eye_r)
    axis = 0
    sx = -p['w']/2; cx = sx + p['w'] - p['Ro']
    xmin = cx - p['Ro']; xmax = max(sx+p['w'], p['eye_r'])
    axis = 128 - (xmin+xmax)/2 + 4
    d = hook(axis, ytop, p['w'], p['Ro'], cy, p['tip_up'], p['bevel'], p['eye_r'], p['eye_hole'], p['eye_gap'], p.get('connect',False))
    open(f"{OUT}/c-crochet-{n}.svg","w").write(svg(256,256,f'<path fill="#000" fill-rule="evenodd" d="{d}"/>',"Jack0237, concept C"))
