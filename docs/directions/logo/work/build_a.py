# A "Point du j" : J geometrique dans une tuile; une coupe horizontale detache le haut de la hampe (carre = point du j)
from geo import *
import sys
OUT=sys.argv[1]
def jpath(sx, y0, w, Ro, cy, term, cut=None):
    """geometric J. stem x sx..sx+w from y0; bowl centre cy, outer radius Ro; left arm rises 'term' above cy.
    cut=(gap) : detach a w x w square at the top"""
    cx = sx + w - Ro; Ri = Ro - w
    top = y0 if cut is None else y0 + w + cut
    d = (f"M{f(sx)} {f(top)}H{f(sx+w)}V{f(cy)}A{f(Ro)} {f(Ro)} 0 0 1 {f(cx-Ro)} {f(cy)}"
         f"V{f(cy-term)}H{f(cx-Ri)}V{f(cy)}A{f(Ri)} {f(Ri)} 0 0 0 {f(sx)} {f(cy)}Z")
    if cut is not None: d += rect(sx, y0, w, w)
    return d
variants = {
 # name: (w, Ro, term, cut, H)
 "v1": dict(w=40, Ro=58, term=10, cut=12, H=148),
 "v2": dict(w=44, Ro=62, term=0,  cut=14, H=152),
 "v3": dict(w=48, Ro=66, term=14, cut=16, H=156),
}
for name, p in variants.items():
    w,Ro,term,cut,H = p['w'],p['Ro'],p['term'],p['cut'],p['H']
    # bbox: x from cx-Ro to sx+w ; width = 2*Ro ; height H from y0 to cy+Ro
    width = 2*Ro
    sx = 128 + width/2 - w - 6   # optical: shift a bit left? (J mass on right) -> we shift right edge
    sx = 128 - width/2 + (2*Ro - w) + 4  # put bbox centred then nudge right 4 (J reads left-light)
    y0 = 128 - H/2 - 4; cy = y0 + H - Ro
    jd = jpath(sx, y0, w, Ro, cy, term, cut)
    tile = rrect(0,0,256,256,44)
    # black master: tile with J knocked out (evenodd)
    open(f"{OUT}/a-point-du-j-{name}.svg","w").write(svg(256,256,f'<path fill="#000" fill-rule="evenodd" d="{tile}{jd}"/>', "Jack0237, concept A"))
    open(f"{OUT}/a-point-du-j-{name}-nu.svg","w").write(svg(256,256,f'<path fill="#000" d="{jd}"/>', "Jack0237, concept A sans tuile"))
