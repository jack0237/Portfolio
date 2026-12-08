import sys
from kitfont import setword, SITE
from fontTools.svgLib.path import parse_path
from fontTools.pens.boundsPen import BoundsPen
K=sys.argv[1]
for name, src in (("zero-avant", SITE), ("zero-apres", "bric-700-w82.ttf")):
    d,_,_ = setword("k0237", 0, 0, 1000, -14, src={1: src}, kern={0: -8 if src!=SITE else 0, 1: 4 if src!=SITE else 0})
    bp=BoundsPen(None); parse_path(d,bp); x0,y0,x1,y1=bp.bounds
    open(f"{K}/tests/{name}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0-20} {y0-20} {x1-x0+40} {y1-y0+40}" role="img" aria-labelledby="t"><title id="t">{name}</title><path fill="#16140F" d="{d}"/></svg>')
