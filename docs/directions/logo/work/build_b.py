# B "Bloc" : le J remplit un carre ; une seule entaille (le contre-poincon) ouvre le haut gauche.
from geo import *
import sys
OUT=sys.argv[1]
def bloc(x0, y0, S, w, up, rb=0, rl=0, ri=0):
    """square J: bbox x0..x0+S, y0..y0+S. stem width w (right), bar height w (bottom), left upturn rises 'up' above bar.
    rb = radius of outer bottom-right corner, rl = outer bottom-left corner, ri = inner corner (bowl) radius"""
    R = x0+S; B = y0+S; L = x0
    tt = B - w - up   # top of left terminal
    d = f"M{f(R-w)} {f(y0)}H{f(R)}"
    d += f"V{f(B-rb)}" + (f"A{f(rb)} {f(rb)} 0 0 1 {f(R-rb)} {f(B)}" if rb else "")
    d += f"H{f(L+rl)}" + (f"A{f(rl)} {f(rl)} 0 0 1 {f(L)} {f(B-rl)}" if rl else "")
    d += f"V{f(tt)}H{f(L+w)}V{f(B-w-ri)}" + (f"A{f(ri)} {f(ri)} 0 0 0 {f(L+w+ri)} {f(B-w)}" if ri else "")
    d += f"H{f(R-w-ri)}" + (f"A{f(ri)} {f(ri)} 0 0 0 {f(R-w)} {f(B-w-ri)}" if ri else "")
    d += "Z"
    return d
V = {
 "v1": dict(S=184, w=64, up=40),
 "v2": dict(S=184, w=64, up=40, rb=64, rl=64),
 "v3": dict(S=184, w=64, up=48, rb=92, rl=0, ri=0),
 "v4": dict(S=184, w=60, up=36, rb=60, rl=60, ri=0),
}
for n, p in V.items():
    S=p['S']; x0=(256-S)/2; y0=(256-S)/2
    d = bloc(x0,y0,S,p['w'],p['up'],p.get('rb',0),p.get('rl',0),p.get('ri',0))
    open(f"{OUT}/b-bloc-{n}.svg","w").write(svg(256,256,f'<path fill="#000" d="{d}"/>',"Jack0237, concept B"))
