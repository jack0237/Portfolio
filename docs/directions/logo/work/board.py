# Planche des concepts : symbole noir, favicon 16/32 (taille reelle + loupe pixel), bande jaune, encre, avatar rond.
import sys
D = sys.argv[1]
INK="#16140F"; YEL="#FFD43B"; PAP="#F7F5EE"
rows = [
 dict(k="avant", name="Actuel · touche « J »", typ="à remplacer", idea="Touche de clavier vue de dessus, deux tons ; le favicon est déjà un dessin différent.",
      sym="avant/avant-touche.svg", tile="avant/avant-favicon.svg", px="avant-favicon", band="avant/avant-lockup-bande.svg", ink="avant/avant-lockup-encre.svg", av=None, rec=False),
 dict(k="a", name="A · Point du j", typ="lettre-symbole en tuile (évolution)", idea="Une seule coupe détache le haut de la hampe : le J capitale devient aussi le j minuscule, son point est un carré de signalisation.",
      sym="a-point-du-j.svg", tile="a-point-du-j-tuile.svg", px="a-point-du-j-tuile", band="a-point-du-j-lockup-bande.svg", ink="a-point-du-j-lockup-encre.svg", av="a-point-du-j-avatar.svg", rec=True),
 dict(k="b", name="B · Bloc", typ="mot-symbole + lettre géométrique", idea="Le J remplit un carré, un seul coin arrondi : il remplace la première lettre du nom et sert seul de favicon.",
      sym="b-bloc.svg", tile="b-bloc-tuile.svg", px="b-bloc-tuile", band="b-bloc-lockup-bande.svg", ink="b-bloc-lockup-encre.svg", av="b-bloc-avatar.svg", rec=False, bh=24, fh=22),
 dict(k="c", name="C · Crochet", typ="pictogramme-lettre", idea="Le J est un crochet de levage (ou de webhook) : un œillet soudé en haut, une pointe biseautée. Ce qui accroche et soulève.",
      sym="c-crochet.svg", tile="c-crochet-tuile.svg", px="c-crochet-tuile", band="c-crochet-lockup-bande.svg", ink="c-crochet-lockup-encre.svg", av="c-crochet-avatar.svg", rec=False, bh=44, fh=40),
]
def row(r):
    av = (f'<div class="av"><img src="{r["av"]}" style="width:96px;height:96px;border-radius:50%"><img src="{r["av"]}" style="width:40px;height:40px;border-radius:50%"><img src="{r["av"]}" style="width:24px;height:24px;border-radius:50%"></div>'
          if r['av'] else '<div class="av muted">pas de version ronde</div>')
    rec = '<span class="rec">Recommandé</span>' if r['rec'] else ''
    return f"""<section class="card{' on' if r['rec'] else ''}">
 <div class="c1"><img class="sym" src="{r['sym']}"><div><h2>{r['name']}</h2>{rec}<p class="typ">{r['typ']}</p><p class="idea">{r['idea']}</p></div></div>
 <div class="c2"><div class="lab">Favicon, taille réelle</div>
   <div class="tabs"><div class="tab lt"><img src="{r['tile']}" width="16" height="16"><span>Jack0237</span></div><div class="tab dk"><img src="{r['tile']}" width="16" height="16"><span>Jack0237</span></div></div>
   <div class="px"><img src="{r['tile']}" width="32" height="32"><img src="{r['tile']}" width="16" height="16"><img class="zoom" src="tests/px/{r['px']}-16.png"><img class="zoom" src="tests/px/{r['px']}-32.png" style="width:64px;height:64px"></div>
   <div class="cap">32 · 16 · loupe ×4 du rendu 16 px · loupe ×2 du 32 px</div></div>
 <div class="c3"><div class="lab">En-tête, bande jaune (36 px)</div>
   <div class="band"><img src="{r['band']}" style="height:{r.get("bh",36)}px"><nav>Projets&nbsp;&nbsp;&nbsp;CV&nbsp;&nbsp;&nbsp;Blog</nav></div>
   <div class="lab">Pied de page, encre</div><div class="foot"><img src="{r["ink"]}" style="height:{r.get("fh",32)}px"></div></div>
 <div class="c4"><div class="lab">Avatar rond</div>{av}</div>
</section>"""
html = f"""<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>
@font-face{{font-family:Mona;src:url(../../../src/fonts/mona-sans-var-latin.woff2) format('woff2');font-weight:400 600}}
@font-face{{font-family:Brico;src:url(../../../src/fonts/bricolage-grotesque-700-latin.woff2) format('woff2');font-weight:700}}
*{{box-sizing:border-box}}body{{margin:0;padding:40px 48px;background:{PAP};font:15px/1.4 Mona,sans-serif;color:{INK};width:1680px}}
h1{{font:700 34px Brico,sans-serif;margin:0 0 4px}} .sub{{color:#5b5648;margin:0 0 28px}}
.card{{display:grid;grid-template-columns:520px 330px 470px 220px;gap:28px;background:#fff;border:2px solid #e4e0d4;border-radius:6px;padding:22px 24px;margin-bottom:18px;align-items:start}}
.card.on{{border-color:{INK}}}
.c1{{display:flex;gap:22px}} .sym{{width:150px;height:150px;flex:none}}
h2{{font:700 22px Brico,sans-serif;margin:4px 0 6px}} .typ{{margin:0 0 6px;color:#5b5648;font-size:14px}} .idea{{margin:0;font-size:15px}}
.rec{{display:inline-block;background:{YEL};font-weight:600;font-size:13px;padding:2px 8px;border-radius:4px;margin-bottom:6px}}
.lab{{font-weight:600;font-size:13px;color:#5b5648;margin:0 0 8px}}
.tabs{{display:flex;gap:8px;margin-bottom:12px}} .tab{{display:flex;align-items:center;gap:6px;padding:7px 10px;border-radius:6px 6px 0 0;font-size:12px;width:150px}}
.tab.lt{{background:#e9e7e1}} .tab.dk{{background:#2b2a27;color:#ddd}}
.px{{display:flex;gap:14px;align-items:flex-end}} .zoom{{width:64px;height:64px;image-rendering:pixelated}}
.cap{{font-size:12px;color:#6d685a;margin-top:6px}}
.band{{background:{YEL};height:76px;display:flex;align-items:center;justify-content:space-between;padding:0 22px;margin-bottom:14px}}
.band nav{{font-size:15px}} .foot{{background:{INK};height:76px;display:flex;align-items:center;padding:0 22px}}
.av{{display:flex;gap:14px;align-items:flex-end;flex-wrap:wrap}} .muted{{color:#888;font-size:13px}}
</style></head><body>
<h1>Jack0237 : logo, concepts (refonte)</h1>
<p class="sub">Symboles en noir d'abord, puis dans la charte Jaune signal (#FFD43B, encre #16140F, papier #F7F5EE). Lettres en chemins, tirées de Bricolage Grotesque 700. Première ligne : le logo actuel, aux mêmes tailles.</p>
{''.join(row(r) for r in rows)}
</body></html>"""
open(f"{D}/concepts.html","w").write(html)
