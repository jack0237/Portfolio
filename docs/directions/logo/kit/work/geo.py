import math
INK="#16140F"; YEL="#FFD43B"; PAP="#F7F5EE"; BRN="#3A362C"; YDK="#E8BC1E"
def f(v): return ("%.2f" % v).rstrip('0').rstrip('.')
def svg(vb_w, vb_h, body, title="Jack0237"):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(vb_w)} {f(vb_h)}" width="{f(vb_w)}" height="{f(vb_h)}" role="img" aria-labelledby="t">'
            f'<title id="t">{title}</title>{body}</svg>\n')
def rrect(x, y, w, h, r):
    """rounded rect as path (clockwise)"""
    return (f"M{f(x+r)} {f(y)}H{f(x+w-r)}A{f(r)} {f(r)} 0 0 1 {f(x+w)} {f(y+r)}V{f(y+h-r)}"
            f"A{f(r)} {f(r)} 0 0 1 {f(x+w-r)} {f(y+h)}H{f(x+r)}A{f(r)} {f(r)} 0 0 1 {f(x)} {f(y+h-r)}"
            f"V{f(y+r)}A{f(r)} {f(r)} 0 0 1 {f(x+r)} {f(y)}Z")
def rect(x,y,w,h): return f"M{f(x)} {f(y)}H{f(x+w)}V{f(y+h)}H{f(x)}Z"
def circle(cx,cy,r,ccw=False):
    s = 0 if ccw else 1
    return f"M{f(cx-r)} {f(cy)}A{f(r)} {f(r)} 0 1 {s} {f(cx+r)} {f(cy)}A{f(r)} {f(r)} 0 1 {s} {f(cx-r)} {f(cy)}Z"
