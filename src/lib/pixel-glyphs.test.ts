import assert from "node:assert/strict";
import { test } from "node:test";
import { spellPixels } from "./pixel-glyphs.ts";

test("I tem 9 pixels começando no canto da origem", () => {
  const points = spellPixels("I", 10, 5);
  assert.equal(points.length, 9);
  assert.deepEqual(points[0], [10, 5]);
});

test("letras seguintes começam depois da largura mais o espaço", () => {
  const points = spellPixels("KI", 0, 0);
  // K tem 4 de largura + 2 de espaço: o I começa em x = 6.
  assert.ok(points.some(([x, y]) => x === 6 && y === 0));
});

test("letra sem desenho é erro citando a letra", () => {
  assert.throws(() => spellPixels("KX", 0, 0), /"X"/);
});
