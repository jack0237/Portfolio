// Logo (DESIGN.md 7, concept « Bloc » du 2026-12-07) : mot-symbole « Jack0237 », le J est un bloc carré à
// un seul coin arrondi. Chemins copiés tels quels de docs/directions/logo/kit/logo/jack0237-logo-site.svg
// (ne pas retaper le nom en police : le J et le 0 étroit n'existent pas dans la police). Coordonnées du mot
// arrondies à l'unité de police (1/729 de la hauteur, 0,03 px à 22 px) pour alléger le HTML ; le kit reste
// la référence exacte (impression, grandes tailles).
// Les chemins (8 Ko) sont écrits une seule fois par page, dans <LogoSprite> (RootDocument) ; l'en-tête et le
// pied de page les reprennent par <use>. Écrits dans chaque logo, ils figuraient quatre fois dans la page
// (HTML et charge RSC, en-tête et pied) : +25 Ko de HTML brut.
// Couleurs en CSS : chaque chemin prend --logo-j / --logo-mot, sinon currentColor (encre dans la bande jaune) ;
// variante « onInk » (pied de page) : J jaune, mot papier. Le SVG est décoratif ; le nom du lien est le texte
// masqué « Jack0237, retour à l'accueil » (dict.nav.logoAria), qui commence par le mot affiché.
// « narrowSymbol » (en-tête) : sous 340 px, logo, FR / EN et « Menu » ne tiennent pas dans la ligne même avec
// le logo de 18 px ; le CSS y remplace le mot par le symbole seul (kit/logo/jack0237-symbole.svg, 24 px),
// sans changer le nom accessible (DESIGN 7, « Sous 360 px »).
// Exportés aussi pour l'image de partage des articles (src/app/(fr)/blog/[id]/opengraph-image.tsx).
export const J = "M516 -660H660V-310A310 310 0 0 1 350 0H50A50 50 0 0 1 0 -50V-260H144V-128H350A166 182 0 0 0 516 -310Z";
export const MOT =
  "M2674 14Q2618 14 2576 -8Q2535 -31 2508 -74Q2480 -118 2466 -182Q2453 -245 2453 -328Q2453 -445 2478 -522Q2503 -598 2553 -636Q2603 -673 2676 -673Q2751 -673 2800 -634Q2850 -596 2874 -520Q2899 -444 2899 -330Q2899 -247 2885 -182Q2871 -118 2842 -74Q2814 -31 2772 -8Q2730 14 2674 14ZM2976 0V-147L3232 -316Q3250 -327 3268 -342Q3287 -357 3302 -376Q3318 -395 3328 -418Q3338 -440 3338 -467Q3338 -494 3326 -514Q3313 -534 3290 -544Q3266 -555 3232 -555Q3198 -555 3176 -544Q3153 -534 3140 -514Q3126 -495 3120 -468Q3115 -441 3115 -409L2977 -437Q2975 -511 3006 -564Q3036 -618 3094 -647Q3152 -676 3235 -676Q3307 -676 3362 -654Q3418 -631 3449 -586Q3480 -542 3480 -477Q3480 -427 3464 -387Q3447 -347 3420 -316Q3394 -284 3362 -260Q3331 -236 3301 -218L3143 -121V-112L3491 -117V0ZM906 14Q862 14 828 -4Q794 -21 775 -54Q756 -87 756 -136Q756 -179 772 -208Q789 -237 821 -255Q853 -273 900 -285Q947 -297 1007 -306Q1039 -311 1060 -316Q1080 -320 1090 -330Q1100 -341 1100 -361Q1100 -389 1080 -409Q1060 -429 1017 -429Q988 -429 964 -419Q939 -409 922 -389Q904 -369 896 -338L769 -377Q781 -418 804 -448Q826 -478 858 -498Q890 -519 931 -529Q972 -539 1020 -539Q1097 -539 1146 -514Q1194 -490 1218 -438Q1242 -387 1242 -306V-216Q1242 -181 1244 -145Q1245 -109 1248 -72Q1250 -36 1253 0H1126Q1122 -25 1118 -58Q1115 -90 1113 -123H1095Q1081 -85 1055 -54Q1029 -23 992 -4Q954 14 906 14ZM3811 14Q3746 14 3698 1Q3649 -12 3617 -37Q3585 -62 3567 -98Q3549 -134 3545 -178L3675 -219Q3677 -188 3688 -165Q3699 -142 3717 -127Q3735 -112 3760 -105Q3785 -98 3814 -98Q3852 -98 3882 -109Q3911 -120 3928 -143Q3944 -166 3944 -201Q3944 -245 3914 -273Q3884 -301 3825 -312Q3766 -322 3677 -314V-396L3899 -538V-547L3578 -544V-661H4044V-526L3836 -386V-377Q3931 -382 3986 -358Q4040 -334 4064 -290Q4087 -247 4087 -196Q4087 -132 4057 -85Q4027 -38 3966 -12Q3905 14 3811 14ZM1906 0V-715H2048V-318Q2079 -339 2108 -364Q2136 -388 2160 -415Q2183 -442 2202 -470Q2220 -498 2233 -525H2398Q2383 -487 2358 -448Q2334 -410 2300 -378Q2267 -345 2223 -322Q2179 -299 2126 -291V-274Q2193 -286 2237 -272Q2281 -258 2310 -228Q2338 -197 2355 -158Q2372 -118 2386 -78L2409 0H2252L2239 -49Q2225 -98 2208 -135Q2191 -172 2164 -192Q2136 -213 2088 -213H2048V0ZM1597 14Q1529 14 1478 -6Q1427 -26 1393 -62Q1359 -98 1342 -148Q1325 -197 1325 -256Q1325 -318 1342 -370Q1360 -421 1394 -459Q1428 -497 1478 -518Q1528 -539 1592 -539Q1656 -539 1704 -518Q1751 -497 1780 -460Q1810 -422 1821 -371L1688 -328Q1685 -359 1672 -382Q1658 -404 1636 -416Q1613 -427 1585 -427Q1556 -427 1535 -416Q1514 -404 1500 -382Q1485 -361 1478 -330Q1470 -300 1470 -262Q1470 -208 1484 -170Q1499 -133 1528 -114Q1556 -94 1598 -94Q1638 -94 1662 -110Q1686 -125 1698 -150Q1709 -174 1712 -200L1838 -172Q1833 -133 1816 -99Q1800 -65 1770 -40Q1740 -15 1698 0Q1655 14 1597 14ZM4234 0Q4234 -67 4248 -138Q4263 -208 4292 -278Q4321 -349 4366 -415Q4412 -481 4475 -538V-547L4136 -543V-661H4603V-541Q4560 -499 4522 -440Q4483 -380 4454 -310Q4426 -239 4410 -160Q4393 -82 4393 0ZM2675 -95Q2693 -95 2708 -108Q2723 -120 2735 -146Q2747 -172 2754 -216Q2760 -261 2760 -325Q2760 -402 2750 -455Q2740 -508 2720 -536Q2701 -564 2674 -564Q2654 -564 2635 -544Q2616 -523 2604 -472Q2593 -422 2593 -331Q2593 -265 2600 -220Q2606 -174 2616 -147Q2627 -120 2642 -108Q2658 -95 2675 -95ZM967 -90Q986 -90 1006 -97Q1025 -104 1044 -116Q1062 -129 1078 -148Q1093 -167 1103 -191L1101 -257Q1092 -253 1082 -250Q1058 -242 1032 -238Q1007 -234 982 -229Q957 -224 938 -216Q918 -208 906 -194Q895 -181 895 -157Q895 -126 915 -108Q935 -90 967 -90Z";


export const VIEWBOX = "0 -715 4603 729";
const SPRITE_ID = "logo-jack0237";

/** Définition unique des chemins du logo, rendue une fois par page (RootDocument). */
export function LogoSprite() {
  return (
    <svg className="logo-sprite" aria-hidden="true" focusable="false">
      {/* <g> et non <symbol> : les chemins restent dans le repère du viewBox de chaque logo (origine à -715) */}
      <defs>
        <g id={SPRITE_ID}>
          <path className="logo__j" style={{ fill: "var(--logo-j, currentColor)" }} d={J} />
          <path className="logo__mot" style={{ fill: "var(--logo-mot, currentColor)" }} d={MOT} />
        </g>
      </defs>
    </svg>
  );
}

const SYMBOLE = "M160 38H216V130A84 84 0 0 1 132 214H54A14 14 0 0 1 40 200V124H96V164H132A28 34 0 0 0 160 130Z";

type Props = { href: string; label: string; onInk?: boolean; narrowSymbol?: boolean };

export function Logo({ href, label, onInk = false, narrowSymbol = false }: Props) {
  return (
    <a className={onInk ? "brand brand--on-ink" : "brand"} href={href}>
      {narrowSymbol && (
        <svg className="brand__symbol" viewBox="0 0 256 256" aria-hidden="true" focusable="false">
          <path fill="currentColor" d={SYMBOLE} />
        </svg>
      )}
      <svg className="brand__logo" viewBox={VIEWBOX} aria-hidden="true" focusable="false">
        <use href={`#${SPRITE_ID}`} />
      </svg>
      <span className="sr-only">{label}</span>
    </a>
  );
}
