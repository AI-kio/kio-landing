/** Um pixel aceso, em coordenadas da grade do cenário. */
export type PixelPoint = [x: number, y: number];

// Letras em grade 5 linhas, só as do nome (detalhe do esboço: "KIO" junto à palmeira).
const GLYPHS: Record<string, number[][]> = {
  K: [[1,0,0,1],[1,0,1,0],[1,1,0,0],[1,0,1,0],[1,0,0,1]],
  I: [[1,1,1],[0,1,0],[0,1,0],[0,1,0],[1,1,1]],
  O: [[0,1,1,0],[1,0,0,1],[1,0,0,1],[1,0,0,1],[0,1,1,0]],
};
const LETTER_GAP = 2;

/**
 * Pixels acesos de uma palavra em pixel art, a partir da origem informada.
 *
 * @example spellPixels("I", 0, 0)[0] // [0, 0]
 */
export function spellPixels(word: string, originX: number, originY: number): PixelPoint[] {
  const points: PixelPoint[] = [];
  let cursorX = originX;
  for (const letter of word) {
    const glyph = GLYPHS[letter];
    if (!glyph) throw new Error(`Letra sem desenho: "${letter}". Esperado uma de ${Object.keys(GLYPHS).join(", ")}.`);
    glyph.forEach((row, rowIndex) =>
      row.forEach((lit, colIndex) => lit && points.push([cursorX + colIndex, originY + rowIndex])),
    );
    cursorX += glyph[0].length + LETTER_GAP;
  }
  return points;
}
