import sys, os, re
K = sys.argv[1]
INK="#16140F"; YEL="#FFD43B"; PAP="#F7F5EE"
def inline(rel, style="", cls=""):
    s = open(os.path.join(K, rel)).read()
    s = re.sub(r'<title id="t">[^<]*</title>', '', s).replace('role="img" aria-labelledby="t"', 'aria-hidden="true"')
    s = re.sub(r' width="[^"]+" height="[^"]+"', '', s, count=1)
    return s.replace('<svg ', f'<svg class="{cls}" style="{style}" ', 1)
CSS = f"""
@font-face{{font-family:Mona;src:url(../../../../src/fonts/mona-sans-var-latin.woff2) format('woff2');font-weight:400 600}}
@font-face{{font-family:Brico;src:url(../../../../src/fonts/bricolage-grotesque-700-latin.woff2) format('woff2');font-weight:700}}
*{{box-sizing:border-box}} body{{margin:0;padding:40px 48px;background:{PAP};color:{INK};font:15px/1.45 Mona,sans-serif;width:1600px}}
h1{{font:700 34px Brico;margin:0 0 4px}} h2{{font:700 20px Brico;margin:0 0 14px}} .sub{{color:#5b5648;margin:0 0 26px}}
.box{{background:#fff;border:2px solid #e4e0d4;border-radius:6px;padding:22px 24px;margin-bottom:18px}}
.grid{{display:grid;gap:18px}} .lab{{font-weight:600;font-size:13px;color:#5b5648;margin:8px 0 0}}
.band{{background:{YEL};height:76px;display:flex;align-items:center;justify-content:space-between;padding:0 28px}}
.band nav{{display:flex;gap:28px;font-size:15px}} .ink{{background:{INK};color:#B8B2A3}} .pap{{background:{PAP}}} .wht{{background:#fff;border:1px solid #e4e0d4}}
.tile{{height:120px;display:flex;align-items:center;justify-content:center;border-radius:4px}}
.px{{image-rendering:pixelated}} .note{{font-size:13px;color:#5b5648}}
table{{border-collapse:collapse;font-size:14px}} td,th{{padding:4px 12px 4px 0;text-align:left;vertical-align:top}}
"""
def page(title, body): return f'<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>{title}</title><style>{CSS}</style></head><body>{body}</body></html>'

# ---------- planche du kit ----------
logo = lambda h, v="jack0237-logo.svg": inline("logo/"+v, f"height:{h}px;display:block")
b = []
b.append('<h1>Jack0237 : kit du logo (concept B « Bloc »)</h1><p class="sub">Le J géométrique remplit un carré à un seul coin arrondi et devient la première lettre du nom. Lettres : contours de Bricolage Grotesque 700 ; le 0 vient du même dessin à la largeur 82 pour ne pas se lire O.</p>')
b.append(f'<div class="box"><h2>Master</h2><div style="padding:30px 0 20px">{logo(150)}</div>'
         '<p class="note">J-bloc : carré = hauteur de capitale (660/1000 em), hampe 144 (= J et k de Bricolage), barre 128 (horizontale amincie de 11 %), ergot 144 × 260, rayon extérieur 310 (0,47 du carré) avec contre-forme concentrique, coin bas gauche 50. Approche J → a = celle du J de Bricolage. Mot : approche -14, k0 -8, 02 +4.</p></div>')
# zero
import subprocess
b.append('<div class="box"><h2>Le 0</h2><div style="display:flex;gap:60px;align-items:flex-end">'
         f'<div>{inline("tests/zero-avant.svg","height:70px;display:block")}<p class="lab">0 du fichier du site (largeur 100) : se lit « JackO237 »</p></div>'
         f'<div>{inline("tests/zero-apres.svg","height:70px;display:block")}<p class="lab">0 retenu : Bricolage 700, largeur 82, même graisse de fût (140)</p></div></div></div>')
# declinaisons
b.append('<div class="box"><h2>Déclinaisons du logo</h2><div class="grid" style="grid-template-columns:1fr 1fr">'
 f'<div><div class="band">{logo(22)}<nav><span>Projets</span><span>CV</span><span>Blog</span><span><b>FR</b> EN</span></nav></div><p class="lab">En-tête, bande jaune : encre, 22 px de haut (taille réelle)</p></div>'
 f'<div><div class="band ink" style="justify-content:flex-start">{logo(22,"jack0237-logo-sur-encre.svg")}</div><p class="lab">Pied de page encre : J jaune, mot papier, version amincie (taille réelle)</p></div>'
 f'<div><div class="tile pap">{logo(56)}</div><p class="lab">Papier : encre (jack0237-logo.svg)</p></div>'
 f'<div><div class="tile ink">{logo(56,"jack0237-logo-sur-encre-papier.svg")}</div><p class="lab">Encre, une couleur papier (alternative)</p></div>'
 f'<div><div class="tile wht">{logo(56,"jack0237-logo-noir.svg")}</div><p class="lab">Une couleur noire</p></div>'
 f'<div><div class="tile" style="background:#000">{logo(56,"jack0237-logo-blanc.svg")}</div><p class="lab">Une couleur blanche (amincie)</p></div>'
 '</div></div>')
# symbole et icones
sv = lambda rel, s, extra="": inline(rel, f"width:{s}px;height:{s}px;display:block;{extra}")
b.append('<div class="box"><h2>Symbole et icônes</h2><div style="display:flex;gap:34px;align-items:flex-end;flex-wrap:wrap">'
 f'<div>{sv("logo/jack0237-symbole.svg",150)}<p class="lab">Symbole encre</p></div>'
 f'<div style="background:{INK};padding:6px">{sv("logo/jack0237-symbole-jaune.svg",138)}</div>'
 f'<div>{sv("logo/jack0237-tuile.svg",150)}<p class="lab">Tuile (192, 512)</p></div>'
 f'<div>{sv("logo/jack0237-apple-touch.svg",120)}<p class="lab">apple-touch 180</p></div>'
 f'<div style="position:relative">{sv("logo/jack0237-maskable.svg",150)}<div style="position:absolute;left:15px;top:15px;width:120px;height:120px;border:2px dashed #FFD43B;border-radius:50%;opacity:.7"></div><p class="lab">Maskable, zone sûre 80 %</p></div>'
 f'<div><img src="social/avatar-400.png" style="width:150px;height:150px;border-radius:50%;display:block"><p class="lab">Avatar 400 (rond)</p></div>'
 f'<div><img src="social/avatar-400.png" style="width:40px;height:40px;border-radius:50%;display:block"><p class="lab">40</p></div>'
 f'<div><img src="social/avatar-encre-400.png" style="width:80px;height:80px;border-radius:50%;display:block"><p class="lab">Variante encre</p></div>'
 '</div></div>')
# petites tailles
b.append('<div class="box"><h2>Petites tailles : coupes dédiées</h2><div style="display:flex;gap:30px;align-items:flex-end">'
 '<div><img class="px" src="tests/px/tuile-master-16.png" style="width:96px"><p class="lab">Master réduit à 16 : flou</p></div>'
 '<div><img class="px" src="tests/px/coupe-16.png" style="width:96px"><p class="lab">Coupe 16 (grille de 16)</p></div>'
 '<div><img class="px" src="tests/px/coupe-32-a-32.png" style="width:96px"><p class="lab">Coupe 32 (grille de 32)</p></div>'
 '<div><img class="px" src="tests/px/tuile-master-48.png" style="width:96px"><p class="lab">Master à 48</p></div>'
 '<div style="display:flex;gap:10px;align-items:center;background:#e9e7e1;padding:8px 12px;border-radius:6px 6px 0 0"><img src="web/icon.svg" width="16" height="16"><span style="font-size:12px">Jack0237 · Dev full-stack</span></div>'
 '<div style="display:flex;gap:10px;align-items:center;background:#2b2a27;color:#ddd;padding:8px 12px;border-radius:6px 6px 0 0"><img src="web/icon.svg" width="16" height="16"><span style="font-size:12px">Jack0237 · Dev full-stack</span></div>'
 '<div><img src="web/icon.svg" width="16" height="16"> <img src="web/icon-32.png" width="32" height="32"><p class="lab">taille réelle</p></div>'
 '</div></div>')
# avant / apres
b.append('<div class="box"><h2>Avant, après</h2><div class="grid" style="grid-template-columns:1fr 1fr">'
 f'<div><div class="band">{inline("../avant/avant-lockup-bande.svg","height:36px;display:block")}<nav><span>Projets</span><span>CV</span><span>Blog</span></nav></div><p class="lab">Avant : touche de clavier</p></div>'
 f'<div><div class="band">{logo(22)}<nav><span>Projets</span><span>CV</span><span>Blog</span></nav></div><p class="lab">Après : Bloc</p></div>'
 '</div></div>')
open(os.path.join(K, "kit.html"), "w").write(page("Jack0237, kit du logo", "".join(b)))

# ---------- guide d'une page ----------
g = []
g.append('<h1>Jack0237 : guide d\'usage du logo</h1><p class="sub">Une page. Fichiers dans <code>docs/directions/logo/kit/</code>. Détail dans GUIDE.md.</p>')
# zone de protection : x = hauteur de l'ergot du J = 260/729 de la hauteur du logo
H = 90; x = H*260/729
g.append(f'<div class="grid" style="grid-template-columns:1fr 1fr">'
 f'<div class="box"><h2>Zone de protection</h2><div style="display:inline-block;padding:{x:.1f}px;outline:2px dashed #c9a400;outline-offset:0;background:repeating-linear-gradient(45deg,#fff7d6 0 6px,#fff 6px 12px)"><div style="background:#fff">{logo(H)}</div></div>'
 f'<p class="note">x = hauteur de l\'ergot du J (0,36 × hauteur du logo). Rien dans cette marge. Symbole seul : x = un quart de sa largeur.</p></div>'
 '<div class="box"><h2>Tailles minimales</h2><table><tr><th>Version</th><th>Écran</th><th>Impression</th></tr>'
 '<tr><td>Logo</td><td>14 px de haut (88 px de large)</td><td>20 mm de large</td></tr>'
 '<tr><td>Symbole</td><td>24 px ; en dessous : coupes 16 et 32</td><td>5 mm</td></tr>'
 '<tr><td>Favicon</td><td>16 et 32 px : <code>icon.svg</code>, <code>favicon.ico</code></td><td>non</td></tr></table>'
 f'<div style="display:flex;gap:24px;align-items:flex-end;margin-top:16px">{logo(14)}{sv("logo/jack0237-symbole.svg",24)}<img src="web/icon.svg" width="16" height="16"></div></div></div>')
g.append('<div class="box"><h2>Couleurs et fonds autorisés</h2><div style="display:flex;gap:16px">'
 f'<div class="tile" style="background:{YEL};width:300px">{logo(30)}</div>'
 f'<div class="tile pap" style="width:300px;border:1px solid #e4e0d4">{logo(30)}</div>'
 f'<div class="tile ink" style="width:300px">{logo(30,"jack0237-logo-sur-encre.svg")}</div>'
 f'<div class="tile wht" style="width:300px">{logo(30,"jack0237-logo-noir.svg")}</div></div>'
 '<p class="note">Jaune #FFD43B · encre #16140F · papier #F7F5EE. Encre sur jaune 12,9:1 ; encre sur papier 16,9:1 ; jaune sur papier 1,3:1 (interdit).</p></div>')
X = lambda inner, cap: f'<div><div class="tile wht" style="position:relative;height:110px">{inner}<div style="position:absolute;inset:0;background:linear-gradient(to top right,transparent 49%,#d33 49.5% 50.5%,transparent 51%)"></div></div><p class="lab">{cap}</p></div>'
dont = [
 (f'<div style="transform:scaleX(1.4)">{logo(28)}</div>', "Ne pas déformer"),
 (f'<div style="background:{PAP};padding:14px">{logo(28,"jack0237-logo-sur-encre.svg").replace(PAP,"#FFFFFF")}</div>', "Pas de jaune sur fond clair"),
 (f'<div style="display:flex;gap:10px;align-items:center">{sv("logo/jack0237-symbole.svg",34)}{logo(28)}</div>', "Pas de symbole devant le mot (« JJack »)"),
 (f'<span style="font:700 34px Brico">Jack0237</span>', "Ne pas retaper le nom dans la police"),
 (f'<div style="width:70px;height:70px;background:{YEL};display:flex;align-items:center;justify-content:center">{sv("logo/jack0237-symbole.svg",46)}</div>', "Pas de tuile jaune à J encre (JavaScript)"),
 (f'<div style="filter:drop-shadow(3px 3px 3px #888)">{logo(28)}</div>', "Pas d'ombre, de dégradé, d'effet"),
 (f'<div style="transform:rotate(-12deg)">{logo(28)}</div>', "Ne pas incliner"),
 (f'<div style="background:{YEL};padding:12px;border-radius:8px">{logo(26)}</div>', "Pas de cartouche autour du mot"),
]
g.append('<div class="box"><h2>À ne pas faire</h2><div class="grid" style="grid-template-columns:repeat(4,1fr)">' + "".join(X(i,c) for i,c in dont) + '</div></div>')
open(os.path.join(K, "guide.html"), "w").write(page("Jack0237, guide du logo", "".join(g)))
print("ok")
