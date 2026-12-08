# Round 2 : definitions finales des trois symboles (canvas 256), en noir.
import math
from geo import *
def j_point(w=42, Ro=56, H=172, cut=14, dx=4, term=6):
    """A. J geometrique, la hampe coupee : le haut (carre w x w) devient le point du j."""
    width = 2*Ro; cxc = 128 + dx
    cx = cxc; sx = cx + Ro - w; Ri = Ro - w
    y0 = 128 - H/2 - 3; cy = y0 + H - Ro
    top = y0 + w + cut
    d = (f"M{f(sx)} {f(top)}H{f(sx+w)}V{f(cy)}A{f(Ro)} {f(Ro)} 0 0 1 {f(cx-Ro)} {f(cy)}"
         f"V{f(cy-term)}H{f(cx-Ri)}V{f(cy)}A{f(Ri)} {f(Ri)} 0 0 0 {f(sx)} {f(cy)}Z")
    d += rect(sx, y0, w, w)
    return d
def bloc(S=180, w=62, up=42, rb=0, rl=0):
    """B. Le J remplit un carre : hampe a droite, barre en bas, ergot a gauche ; une seule entaille."""
    x0 = (256-S)/2; y0 = (256-S)/2 - 2
    R = x0+S; B = y0+S; L = x0; tt = B - w - up
    d = f"M{f(R-w)} {f(y0)}H{f(R)}V{f(B-rb)}" + (f"A{f(rb)} {f(rb)} 0 0 1 {f(R-rb)} {f(B)}" if rb else "")
    d += f"H{f(L+rl)}" + (f"A{f(rl)} {f(rl)} 0 0 1 {f(L)} {f(B-rl)}" if rl else "")
    d += f"V{f(tt)}H{f(L+w)}V{f(B-w)}H{f(R-w)}Z"
    return d
def crochet(w=42, Ro=60, H=200, tip_up=30, bevel=22, eye_r=33, eye_hole=14, dx=6):
    """C. Crochet : hampe + bol de J, oeillet annulaire soude au sommet, pointe biseautee."""
    ytop = (256-H)/2; ey = ytop + eye_r; cy = ytop + H - Ro
    # bbox x: from (axis - w/2 + w - Ro) - Ro to max(axis+w/2, axis+eye_r)
    left_off = -w/2 + w - 2*Ro; right_off = max(w/2, eye_r)
    axis = 128 - (left_off+right_off)/2 + dx
    sx = axis - w/2; cx = sx + w - Ro; Ri = Ro - w
    stem_top = ey + eye_r - 12
    xl = cx-Ro; xr = cx-Ri
    bevel = w*math.tan(math.radians(30))  # biseau a 30 degres exacts
    d = (f"M{f(sx)} {f(stem_top)}H{f(sx+w)}V{f(cy)}A{f(Ro)} {f(Ro)} 0 0 1 {f(xl)} {f(cy)}"
         f"V{f(cy-tip_up)}L{f(xr)} {f(cy-tip_up-bevel)}V{f(cy)}A{f(Ri)} {f(Ri)} 0 0 0 {f(sx)} {f(cy)}Z")
    d += circle(axis, ey, eye_r) + circle(axis, ey, eye_hole, ccw=True)
    return d
