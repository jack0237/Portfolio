# Kit du logo Jack0237, concept B « Bloc ». Construit le master, les declinaisons et les fichiers web.
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from kitfont import setword, SITE, gbounds
from fontTools.svgLib.path import parse_path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
import pathops
K = sys.argv[1]; ZERO = sys.argv[2]   # dossier kit, police Bricolage 700 wdth 82 (zero)
INK="#16140F"; YEL="#FFD43B"; PAP="#F7F5EE"
def f(v): return ("%.2f" % v).rstrip('0').rstrip('.')

def bloc(x, y, S, w, h, up, rb, rl):
    """J-bloc : carre S en (x,y) ; hampe w (droite), barre h (bas), ergot de largeur w qui monte de 'up' au-dessus
    de la barre ; coin exterieur bas droit rayon rb, contre-forme arrondie concentrique (ellipse rb-w, rb-h) ;
    coin bas gauche rayon rl."""
    R = x+S; B = y+S; L = x; cx = R-rb; cy = B-rb
    irx, iry = rb-w, rb-h
    tt = B - h - up
    d = (f"M{f(R-w)} {f(y)}H{f(R)}V{f(cy)}A{f(rb)} {f(rb)} 0 0 1 {f(cx)} {f(B)}H{f(L+rl)}"
         f"A{f(rl)} {f(rl)} 0 0 1 {f(L)} {f(B-rl)}V{f(tt)}H{f(L+w)}V{f(B-h)}H{f(cx)}"
         f"A{f(irx)} {f(iry)} 0 0 0 {f(R-w)} {f(cy)}Z")
    return d

def to_pp(d):
    p = pathops.Path(); parse_path(d, p.getPen()); return p
def from_pp(p):
    pen = SVGPathPen(None, ntos=lambda v: ("%.2f" % v).rstrip('0').rstrip('.')); p.draw(pen); return pen.getCommands()
def inset(d, t):
    """amincit le dessin de t de chaque cote (irradiation) : forme - trait de largeur 2t"""
    p = to_pp(d); p2 = pathops.Path(); parse_path(d, p2.getPen())
    p2.stroke(2*t, pathops.LineCap.BUTT_CAP, pathops.LineJoin.MITER_JOIN, 4)
    return from_pp(pathops.op(p, p2, pathops.PathOp.DIFFERENCE))
def union(d):
    p = to_pp(d); p.simplify(); return from_pp(p)
def bounds(d):
    bp = BoundsPen(None); parse_path(d, bp); return bp.bounds
def svg(vb, body, title):
    x, y, w, h = vb
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(x)} {f(y)} {f(w)} {f(h)}" width="{f(w)}" height="{f(h)}" '
            f'role="img" aria-labelledby="t"><title id="t">{title}</title>{body}</svg>\n')
def W(rel, content): open(os.path.join(K, rel), "w").write(content)

# ---------- 1. Mot-symbole (unites de la police, 1000/em, ligne de base y=0) ----------
CAP = 660
# J-bloc a la graisse du texte : hampe 144 (= J et k de Bricolage), barre 128 (horizontale amincie ~11 %),
# ergot 144 de large qui monte de 132 au-dessus de la barre ; rayon bas droit 0,47 x S ; bas gauche 0,075 x S.
JW = bloc(0, -CAP, CAP, 144, 128, 132, 310, 50)
GAP_JA = 71 + 39 - 14          # approche du J de Bricolage + approche gauche du a - approche du mot
TR = -14
xa = CAP + GAP_JA - 39          # origine du a
wd, boxes, end = setword("ack0237", xa, 0, 1000, TR, src={3: ZERO}, kern={2: -8, 3: 4})
wd = union(wd)   # fusionne les contours qui se chevauchent dans les glyphes (plus de coutures)
WORD = JW + wd
xb0, yb0, xb1, yb1 = bounds(WORD)
PADV = 0
VB = (xb0, yb0, xb1-xb0, yb1-yb0)
JW_only = JW
print("wordmark bbox", [round(v) for v in (xb0, yb0, xb1, yb1)], "ratio", round((xb1-xb0)/(yb1-yb0), 2))

T = "Jack0237"
def wm(fill_j, fill_w, thin=0):
    j = inset(JW, thin) if thin else JW; w = inset(wd, thin) if thin else wd
    if fill_j == fill_w:
        return f'<path fill="{fill_j}" d="{j} {w}"/>'
    return f'<path id="j" fill="{fill_j}" d="{j}"/><path id="mot" fill="{fill_w}" d="{w}"/>'
THIN = 4   # amincissement des versions claires sur fond fonce (4 unites/1000 de chaque cote, ~5,5 % de la hampe)
W("logo/jack0237-logo.svg", svg(VB, wm(INK, INK), T))
W("logo/jack0237-logo-sur-encre.svg", svg(VB, wm(YEL, PAP, THIN), T))
W("logo/jack0237-logo-sur-encre-papier.svg", svg(VB, wm(PAP, PAP, THIN), T))
W("logo/jack0237-logo-noir.svg", svg(VB, wm("#000000", "#000000"), T))
W("logo/jack0237-logo-blanc.svg", svg(VB, wm("#FFFFFF", "#FFFFFF", THIN), T))
W("tests/jack0237-logo-sur-encre-non-aminci.svg", svg(VB, wm(YEL, PAP), T + " (controle, non aminci)"))

# ---------- 2. Symbole (canevas 256) : coupe « icone », plus grasse que le J du mot ----------
S = 176; x0 = (256-S)/2; y0 = (256-S)/2 - 2      # releve de 2 : centre optique
SYM = bloc(x0, y0, S, 56, 50, 40, 84, 14)        # hampe 0,32 S, barre 0,28 S, ergot +0,23 S
W("logo/jack0237-symbole.svg", svg((0,0,256,256), f'<path fill="{INK}" d="{SYM}"/>', T))
W("logo/jack0237-symbole-noir.svg", svg((0,0,256,256), f'<path fill="#000000" d="{SYM}"/>', T))
W("logo/jack0237-symbole-jaune.svg", svg((0,0,256,256), f'<path fill="{YEL}" d="{inset(SYM, 1.5)}"/>', T))
W("logo/jack0237-symbole-blanc.svg", svg((0,0,256,256), f'<path fill="#FFFFFF" d="{inset(SYM, 1.5)}"/>', T))
# tuile (icones d'app) : tuile encre rayon 44/256, J jaune a 62 % ; amincissement d'irradiation inclus
def rrect(x, y, w, h, r):
    return (f"M{f(x+r)} {f(y)}H{f(x+w-r)}A{f(r)} {f(r)} 0 0 1 {f(x+w)} {f(y+r)}V{f(y+h-r)}A{f(r)} {f(r)} 0 0 1 {f(x+w-r)} {f(y+h)}"
            f"H{f(x+r)}A{f(r)} {f(r)} 0 0 1 {f(x)} {f(y+h-r)}V{f(y+r)}A{f(r)} {f(r)} 0 0 1 {f(x+r)} {f(y)}Z")
def sym_at(size, cx=128, cy=126):
    s = size/S
    return bloc(cx - size/2, cy - size/2, size, 56*s, 50*s, 40*s, 84*s, 14*s)
TILE = rrect(0, 0, 256, 256, 44)
tile_sym = inset(sym_at(160), 1.5)
W("logo/jack0237-tuile.svg", svg((0,0,256,256), f'<path fill="{INK}" d="{TILE}"/><path fill="{YEL}" d="{tile_sym}"/>', T))

# ---------- 3. Coupe 16 px (grille de 16, un pixel = 1 unite) ----------
# tuile 16 rayon 3 ; J de x 3 a 13 et de y 3 a 13 : hampe 4 px (9-13), barre 3 px (10-13), ergot 3 px (3-6) monte a y 7,
# coin bas droit rayon 4, contre-forme concentrique (rayons 0 et 1 : angle vif interieur assume), bas gauche vif.
SM = (f"M9 3H13V9A4 4 0 0 1 9 13H3V7H6V10H9Z")
TILE16 = rrect(0, 0, 16, 16, 3)
W("logo/jack0237-favicon-16.svg", svg((0,0,16,16), f'<path fill="{INK}" d="{TILE16}"/><path fill="{YEL}" d="{SM}"/>', T))
W("web/icon.svg", svg((0,0,16,16), f'<path fill="{INK}" d="{TILE16}"/><path fill="{YEL}" d="{SM}"/>', T))
# coupe 32 (grille de 32) pour icon-32 et la couche 32/48 du .ico
SM32 = "M18 5H26V17A8 8 0 0 1 18 25H6V13H12V19H18Z"
TILE32 = rrect(0, 0, 32, 32, 6)
W("logo/jack0237-favicon-32.svg", svg((0,0,32,32), f'<path fill="{INK}" d="{TILE32}"/><path fill="{YEL}" d="{SM32}"/>', T))

# ---------- 4. Avatar et maskable ----------
av = inset(sym_at(132, 128, 128), 1.5)
W("social/avatar.svg", svg((0,0,256,256), f'<rect width="256" height="256" fill="{YEL}"/><path fill="{INK}" d="{sym_at(124,128,127)}"/>', T))
W("social/avatar-encre.svg", svg((0,0,256,256), f'<rect width="256" height="256" fill="{INK}"/><path fill="{YEL}" d="{inset(sym_at(124,128,127),1.5)}"/>', T))
W("logo/jack0237-maskable.svg", svg((0,0,256,256), f'<rect width="256" height="256" fill="{INK}"/><path fill="{YEL}" d="{inset(sym_at(116,128,127),1.5)}"/>', T))
print("ok")

# ---------- 5. apple-touch (carre plein, iOS arrondit lui-meme) ----------
W("logo/jack0237-apple-touch.svg", svg((0,0,256,256), f'<rect width="256" height="256" fill="{INK}"/><path fill="{YEL}" d="{inset(sym_at(150,128,127),1.5)}"/>', T))

# ---------- 6. Version pour le site (SVG inline, currentColor, J et mot separes) ----------
site = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(VB[0])} {f(VB[1])} {f(VB[2])} {f(VB[3])}" aria-hidden="true" focusable="false">'
        f'<path class="logo__j" fill="currentColor" d="{JW}"/><path class="logo__mot" fill="currentColor" d="{wd}"/></svg>\n')
W("logo/jack0237-logo-site.svg", site)
print("viewBox", [f(v) for v in VB])
