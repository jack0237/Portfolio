// Mesure approchée d'un texte à partir des chasses d'une police TrueType (tables cmap, hmtx, hhea, head), sans
// crénage. Sert à l'image de partage des articles (src/app/(fr)/blog/[id]/opengraph-image.tsx) : next/og (Satori)
// rogne la mesure à `lineClamp` lignes, et `textWrap: balance` combiné à cette limite resserre alors le titre
// jusqu'à en couper davantage. On n'équilibre donc que les titres qui tiennent dans la limite.

export type FontMetrics = { advance: (codePoint: number) => number; unitsPerEm: number };

/** Lit les chasses d'un fichier ttf ou otf (sous-table cmap de format 4 ou 12). */
export function readFontMetrics(file: Uint8Array): FontMetrics {
  const view = new DataView(file.buffer, file.byteOffset, file.byteLength);
  const tables = new Map<string, number>();
  const numTables = view.getUint16(4);
  for (let i = 0; i < numTables; i++) {
    const rec = 12 + i * 16;
    const tag = String.fromCharCode(...file.subarray(rec, rec + 4));
    tables.set(tag, view.getUint32(rec + 8));
  }
  const table = (tag: string) => {
    const offset = tables.get(tag);
    if (offset === undefined) throw new Error(`table ${tag} absente`);
    return offset;
  };
  const unitsPerEm = view.getUint16(table("head") + 18);
  const numberOfHMetrics = view.getUint16(table("hhea") + 34);
  const hmtx = table("hmtx");
  const glyphAdvance = (glyph: number) => view.getUint16(hmtx + 4 * Math.min(glyph, numberOfHMetrics - 1));

  // Sous-table Unicode : format 12 (plan complet) de préférence, sinon format 4 (BMP).
  const cmap = table("cmap");
  let format4 = -1;
  let format12 = -1;
  for (let i = 0; i < view.getUint16(cmap + 2); i++) {
    const rec = cmap + 4 + i * 8;
    const platform = view.getUint16(rec);
    const sub = cmap + view.getUint32(rec + 4);
    const format = view.getUint16(sub);
    if (platform !== 0 && platform !== 3) continue;
    if (format === 12) format12 = sub;
    else if (format === 4) format4 = sub;
  }

  const glyphOf = (cp: number): number => {
    if (format12 >= 0) {
      const groups = view.getUint32(format12 + 12);
      for (let g = 0; g < groups; g++) {
        const rec = format12 + 16 + g * 12;
        const start = view.getUint32(rec);
        if (cp >= start && cp <= view.getUint32(rec + 4)) return view.getUint32(rec + 8) + cp - start;
      }
      return 0;
    }
    if (format4 < 0 || cp > 0xffff) return 0;
    const segCount = view.getUint16(format4 + 6) / 2;
    const ends = format4 + 14;
    const starts = ends + segCount * 2 + 2;
    const deltas = starts + segCount * 2;
    const rangeOffsets = deltas + segCount * 2;
    for (let s = 0; s < segCount; s++) {
      if (cp > view.getUint16(ends + s * 2)) continue;
      const start = view.getUint16(starts + s * 2);
      if (cp < start) return 0;
      const delta = view.getInt16(deltas + s * 2);
      const rangeOffset = view.getUint16(rangeOffsets + s * 2);
      if (rangeOffset === 0) return (cp + delta) & 0xffff;
      const glyph = view.getUint16(rangeOffsets + s * 2 + rangeOffset + (cp - start) * 2);
      return glyph === 0 ? 0 : (glyph + delta) & 0xffff;
    }
    return 0;
  };

  return { advance: (cp) => glyphAdvance(glyphOf(cp)), unitsPerEm };
}

/**
 * Nombre de lignes d'un texte coupé aux espaces ordinaires (l'espace insécable lie), à `width` px, approché
 * par excès de `slack` (part de largeur gardée en réserve pour le crénage et l'arrondi).
 */
export function countLines(
  text: string,
  metrics: FontMetrics,
  opts: { fontSize: number; letterSpacing?: number; width: number; slack?: number }
): number {
  const { fontSize, letterSpacing = 0, width, slack = 0.04 } = opts;
  const scale = fontSize / metrics.unitsPerEm;
  const measure = (s: string) =>
    [...s].reduce((sum, ch) => sum + metrics.advance(ch.codePointAt(0)!) * scale + letterSpacing, 0);
  const max = width * (1 - slack);
  const space = measure(" ");
  let lines = 1;
  let line = 0;
  for (const word of text.split(/ +/).filter(Boolean)) {
    const w = measure(word);
    if (line > 0 && line + space + w > max) {
      lines++;
      line = w;
    } else {
      line += (line > 0 ? space : 0) + w;
    }
  }
  return lines;
}
