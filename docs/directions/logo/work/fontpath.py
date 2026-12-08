"""Glyph outlines from local OFL fonts -> SVG path data (y down)."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
BRIC = "/home/jason/Documents/GitHub/portfolio/src/fonts/bricolage-grotesque-700-latin.woff2"
_f = TTFont(BRIC); _gs = _f.getGlyphSet(); _cmap = _f.getBestCmap()
def _kern_table():
    kt = {}
    try:
        gpos = _f['GPOS'].table
        for li in gpos.LookupList.Lookup:
            if li.LookupType != 2: continue
            for st in li.SubTable:
                if st.Format == 1:
                    cov = st.Coverage.glyphs
                    for i, ps in enumerate(st.PairSet):
                        for pvr in ps.PairValueRecord:
                            v = pvr.Value1.XAdvance if pvr.Value1 and hasattr(pvr.Value1,'XAdvance') else 0
                            if v: kt[(cov[i], pvr.SecondGlyph)] = kt.get((cov[i], pvr.SecondGlyph), 0) + v
                elif st.Format == 2:
                    cov = st.Coverage.glyphs
                    c1 = st.ClassDef1.classDefs; c2 = st.ClassDef2.classDefs
                    for g1 in cov:
                        k1 = c1.get(g1, 0)
                        for g2 in _f.getGlyphOrder():
                            k2 = c2.get(g2, 0)
                            r = st.Class1Record[k1].Class2Record[k2]
                            v = getattr(r.Value1, 'XAdvance', 0) if r.Value1 else 0
                            if v: kt[(g1, g2)] = kt.get((g1, g2), 0) + v
    except Exception as e:
        print('kern err', e)
    return kt
_KT = None
def kern(a, b):
    global _KT
    if _KT is None: _KT = _kern_table()
    return _KT.get((_cmap[ord(a)], _cmap[ord(b)]), 0)
def glyph(ch, x, baseline, size):
    """path d for one glyph; x,baseline in svg units; size = font size (em) in svg units"""
    s = size / 1000.0
    pen = SVGPathPen(_gs, ntos=lambda v: ("%.2f" % v).rstrip('0').rstrip('.'))
    _gs[_cmap[ord(ch)]].draw(TransformPen(pen, (s, 0, 0, -s, x, baseline)))
    return pen.getCommands()
def advance(ch, size): return _f['hmtx'][_cmap[ord(ch)]][0] * size / 1000.0
def word(text, x, baseline, size, tracking=0.0, extra=None):
    """returns (d, end_x). tracking in em/1000 units; extra: dict index->additional units (em/1000) after glyph i"""
    ds = []; cx = x; s = size/1000.0
    for i, ch in enumerate(text):
        ds.append(glyph(ch, cx, baseline, size))
        adv = _f['hmtx'][_cmap[ord(ch)]][0]
        if i + 1 < len(text): adv += kern(ch, text[i+1]) + tracking + (extra or {}).get(i, 0)
        cx += adv * s
    return " ".join(ds), cx
def bounds(text, size=1000, tracking=0, extra=None):
    from fontTools.pens.recordingPen import RecordingPen
    # compute via BoundsPen over each glyph
    xmin=ymin=1e9; xmax=ymax=-1e9; cx=0
    for i,ch in enumerate(text):
        bp=BoundsPen(_gs); _gs[_cmap[ord(ch)]].draw(bp)
        if bp.bounds:
            a,b,c,d=bp.bounds; xmin=min(xmin,cx+a); xmax=max(xmax,cx+c); ymin=min(ymin,b); ymax=max(ymax,d)
        adv=_f['hmtx'][_cmap[ord(ch)]][0]
        if i+1<len(text): adv+=kern(ch,text[i+1])+tracking+(extra or {}).get(i,0)
        cx+=adv
    k=size/1000; return xmin*k, ymin*k, xmax*k, ymax*k
