from marks import *
import sys; OUT=sys.argv[1]
def w(name, d, rule="nonzero"):
    open(f"{OUT}/{name}.svg","w").write(svg(256,256,f'<path fill="#000" fill-rule="{rule}" d="{d}"/>'))
w("a2-v4", j_point())
w("a2-v5", j_point(w=44, Ro=58, H=180, cut=16, term=10))
w("a2-v5-tuile", rrect(0,0,256,256,44)+j_point(w=44, Ro=58, H=176, cut=16, term=10), "evenodd")
w("b2-v5", bloc(rb=90, rl=18))
w("b2-v6", bloc(rb=62, rl=62))
w("b2-v7", bloc(rb=90, rl=0, up=50))
w("c2-v4", crochet())
w("c2-v5", crochet(w=44, Ro=62, tip_up=40, bevel=26, eye_r=30, eye_hole=13))
