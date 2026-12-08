from marks import *
from fontpath import word, bounds
import sys, os, re
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
TR = -14  # approche du mot (unites/1000 em)
A = j_point(w=44, Ro=58, H=176, cut=16, term=10)
B = bloc(rb=90, rl=18)
C = crochet()
TILE = rrect(0, 0, 256, 256, 44)
def bbox_of(d):
    from fontTools.svgLib.path import parse_path
    from fontTools.pens.boundsPen import BoundsPen
    bp = BoundsPen(None); parse_path(d, bp); return bp.bounds
def scaled(d, s, tx, ty, fill, rule="nonzero"):
    return f'<path fill="{fill}" fill-rule="{rule}" transform="translate({f(tx)} {f(ty)}) scale({f(s)})" d="{d}"/>'
def W(name, w, h, body, title):
    open(f"{OUT}/{name}.svg", "w").write(svg(w, h, body, title))

concepts = {
  "a-point-du-j": dict(d=A, tile=True,  title="Jack0237, concept A, Point du j"),
  "b-bloc":       dict(d=B, tile=False, title="Jack0237, concept B, Bloc"),
  "c-crochet":    dict(d=C, tile=False, title="Jack0237, concept C, Crochet"),
}
for key, c in concepts.items():
    d, T = c['d'], c['title']
    # 1) symbole noir
    if c['tile']:
        W(key, 256, 256, f'<path fill="#000" fill-rule="evenodd" d="{TILE}{d}"/>', T)
    else:
        W(key, 256, 256, f'<path fill="#000" d="{d}"/>', T)
    # 2) tuile (favicon / icone) : encre + marque jaune ; marque a ~70 % pour B/C
    if c['tile']:
        tile_body = f'<path fill="{INK}" d="{TILE}"/><path fill="{YEL}" d="{d}"/>'
        tile_body_y = f'<path fill="{YEL}" d="{TILE}"/><path fill="{INK}" d="{d}"/>'
        avatar = f'<circle cx="128" cy="128" r="128" fill="{YEL}"/>' + scaled(d, 0.86, 128-128*0.86, 128-128*0.86, INK)
    else:
        x0,y0,x1,y1 = bbox_of(d); mw, mh = x1-x0, y1-y0
        s = 168/max(mw, mh); tx = 128 - s*(x0+x1)/2 + 2; ty = 128 - s*(y0+y1)/2 - 2
        tile_body = f'<path fill="{INK}" d="{TILE}"/>' + scaled(d, s, tx, ty, YEL)
        tile_body_y = f'<path fill="{YEL}" d="{TILE}"/>' + scaled(d, s, tx, ty, INK)
        s2 = 150/max(mw, mh); tx2 = 128 - s2*(x0+x1)/2 + 2; ty2 = 128 - s2*(y0+y1)/2 - 2
        avatar = f'<circle cx="128" cy="128" r="128" fill="{YEL}"/>' + scaled(d, s2, tx2, ty2, INK)
    W(key+"-tuile", 256, 256, tile_body, T+", tuile")
    W(key+"-tuile-jaune", 256, 256, tile_body_y, T+", tuile jaune")
    W(key+"-avatar", 256, 256, avatar, T+", avatar rond")
    # 3) lockups (hauteur 256)
    if c['tile']:
        mark_h = 256; mx0 = 0; mx1 = 256; my0 = 0
        cap = 0.43*256
    else:
        x0,y0,x1,y1 = bbox_of(d); mark_h = y1-y0; mx0, mx1, my0 = x0, x1, y0
        cap = 0.46*mark_h
    size = cap/0.66
    gap = 0.24*mark_h if not c['tile'] else 0.27*256
    bx0, _, bx1, _ = bounds("Jack0237", size, TR)
    mid = (my0 + mark_h/2) if not c['tile'] else 128
    base = mid + cap/2
    wx = mx1 + gap - bx0
    wd, _ = word("Jack0237", wx, base, size, TR)
    total_w = wx + bx1 + 8
    vx = mx0 - 8 if not c['tile'] else 0
    vbw = total_w - vx
    def lock(mark_fill, word_fill, tile_fill=None, mark_on_tile=None):
        if c['tile']:
            m = f'<path fill="{tile_fill}" d="{TILE}"/><path fill="{mark_on_tile}" d="{d}"/>' if tile_fill else f'<path fill="{mark_fill}" fill-rule="evenodd" d="{TILE}{d}"/>'
        else:
            m = f'<path fill="{mark_fill}" d="{d}"/>'
        return f'<g transform="translate({f(-vx)} 0)"><g id="symbole">{m}</g><path id="mot" fill="{word_fill}" d="{wd}"/></g>'
    W(key+"-lockup", vbw, 256, lock("#000", "#000"), T+", lockup")
    W(key+"-lockup-bande", vbw, 256, lock(INK, INK, INK, YEL), T+", lockup sur bande jaune")
    W(key+"-lockup-encre", vbw, 256, lock(YEL, PAP, YEL, INK), T+", lockup sur encre")
    W(key+"-lockup-papier", vbw, 256, lock(INK, INK, INK, YEL), T+", lockup sur papier")
print("ok")

# --- B : mot-symbole. Le bloc remplace le J du nom (bloc redessine a la graisse du mot) ---
def b_word(word_fill, mark_fill, name, title):
    size = 250; cap = 0.66*size            # hauteur de capitale = 165
    Bw = bloc(S=180, w=45, up=36, rb=84, rl=14)
    x0,y0,x1,y1 = bbox_of(Bw); s = cap/(y1-y0)
    base = 128 + cap/2
    tx = 16 - s*x0; ty = base - s*y1
    jw = s*(x1-x0)
    bx0,_,bx1,_ = bounds("ack0237", size, TR)
    wx = 16 + jw + 0.085*size - bx0
    wd,_ = word("ack0237", wx, base, size, TR)
    vbw = wx + bx1 + 16
    body = scaled(Bw, s, tx, ty, mark_fill) + f'<path id="mot" fill="{word_fill}" d="{wd}"/>'
    W(name, vbw, 256, body, title)
T = "Jack0237, concept B, Bloc, mot-symbole"
b_word("#000", "#000", "b-bloc-lockup", T)
b_word(INK, INK, "b-bloc-lockup-bande", T+" sur bande jaune")
b_word(INK, INK, "b-bloc-lockup-papier", T+" sur papier")
b_word(PAP, YEL, "b-bloc-lockup-encre", T+" sur encre")

# --- Avant : la touche actuelle (DESIGN 7), recreee pour la comparaison ---
from fontpath import glyph, advance
def avant(word_fill, key, face, jcol, name):
    k = 256/36
    jd = glyph("J", 0, 0, 18*k)
    # centre du J sur la face (x 3..33, y 3..29)
    jx = (18 - (13+302)/2*18/1000)*k ; jb = (16 + 660/2*18/1000)*k
    jd = glyph("J", jx, jb, 18*k)
    cap = 0.66*21*k; base = 128 + cap/2
    bx0,_,bx1,_ = bounds("Jack0237", 21*k, 0)
    wx = 256 + 10*k - bx0
    wd,_ = word("Jack0237", wx, base, 21*k, 0)
    body = (f'<path fill="{key}" d="{rrect(0,0,256,256,8*k)}"/><path fill="{face}" d="{rrect(3*k,3*k,30*k,26*k,5*k)}"/>'
            f'<path fill="{jcol}" d="{jd}"/><path fill="{word_fill}" d="{wd}"/>')
    W(name, wx+bx1+8, 256, body, "Jack0237, logo actuel (touche)")
    tile = (f'<path fill="{key}" d="{rrect(0,0,256,256,8*k)}"/><path fill="{face}" d="{rrect(3*k,3*k,30*k,26*k,5*k)}"/><path fill="{jcol}" d="{jd}"/>')
    return tile
os.makedirs(OUT+"/avant", exist_ok=True)
t = avant(INK, INK, BRN, YEL, "avant/avant-lockup-bande")
W("avant/avant-touche", 256, 256, t, "Jack0237, touche actuelle")
avant(PAP, YEL, YDK, INK, "avant/avant-lockup-encre")
