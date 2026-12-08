"""Contours Bricolage Grotesque 700 (opsz 14 = fichier du site) + zero issu de l'axe de largeur."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
SITE = "/home/jason/Documents/GitHub/portfolio/src/fonts/bricolage-grotesque-700-latin.woff2"
_fonts = {}
def font(path):
    if path not in _fonts:
        f = TTFont(path); _fonts[path] = (f, f.getGlyphSet(), f.getBestCmap())
    return _fonts[path]
def gpath(path, ch, x, base, size):
    f, gs, cm = font(path); s = size/1000
    pen = SVGPathPen(gs, ntos=lambda v: ("%.2f" % v).rstrip('0').rstrip('.'))
    gs[cm[ord(ch)]].draw(TransformPen(pen, (s, 0, 0, -s, x, base)))
    return pen.getCommands()
def gbounds(path, ch):
    f, gs, cm = font(path); bp = BoundsPen(gs); gs[cm[ord(ch)]].draw(bp); return bp.bounds
def gadv(path, ch):
    f, gs, cm = font(path); return f['hmtx'][cm[ord(ch)]][0]
def setword(text, x, base, size, tracking=0, src=None, kern=None):
    """src: dict index->font path (override per glyph); kern: dict index->units after glyph i.
    returns (d, list of (char, x_left_ink, x_right_ink) in svg units), end advance x"""
    src = src or {}; kern = kern or {}; s = size/1000; cx = x; ds = []; boxes = []
    for i, ch in enumerate(text):
        p = src.get(i, SITE)
        ds.append(gpath(p, ch, cx, base, size))
        b = gbounds(p, ch) or (0,0,0,0); boxes.append((ch, cx + b[0]*s, cx + b[2]*s))
        cx += (gadv(p, ch) + (tracking + kern.get(i, 0) if i+1 < len(text) else 0)) * s
    return " ".join(ds), boxes, cx
