import assert from "node:assert/strict";
import { test } from "node:test";
import { clampSlideIndex, decideSwipeStep, decideWheelStep, isAtScrollEdge } from "./carousel-step.ts";

const shortSlide = { scrollTop: 0, clientHeight: 800, scrollHeight: 800 };
const tallSlideAtTop = { scrollTop: 0, clientHeight: 800, scrollHeight: 1600 };
const tallSlideAtBottom = { scrollTop: 800, clientHeight: 800, scrollHeight: 1600 };

test("slide que cabe na tela está nas duas bordas", () => {
  assert.equal(isAtScrollEdge(shortSlide, 1), true);
  assert.equal(isAtScrollEdge(shortSlide, -1), true);
});

test("slide alto no topo só deixa voltar; no fim só deixa avançar", () => {
  assert.equal(isAtScrollEdge(tallSlideAtTop, 1), false);
  assert.equal(isAtScrollEdge(tallSlideAtTop, -1), true);
  assert.equal(isAtScrollEdge(tallSlideAtBottom, 1), true);
});

test("borda tolera 2px de arredondamento", () => {
  assert.equal(isAtScrollEdge({ scrollTop: 797.4, clientHeight: 800, scrollHeight: 1600 }, 1), true);
});

test("roda só troca de slide depois de 45px", () => {
  assert.equal(decideWheelStep(40), 0);
  assert.equal(decideWheelStep(46), 1);
  assert.equal(decideWheelStep(-46), -1);
});

test("arrasto só troca de slide depois de 55px", () => {
  assert.equal(decideSwipeStep(50), 0);
  assert.equal(decideSwipeStep(60), 1);
  assert.equal(decideSwipeStep(-60), -1);
});

test("índice fica entre o primeiro e o último slide", () => {
  assert.equal(clampSlideIndex(-1, 5), 0);
  assert.equal(clampSlideIndex(7, 5), 4);
  assert.equal(clampSlideIndex(2, 5), 2);
});

test("quantidade de slides zero é erro citando o valor", () => {
  assert.throws(() => clampSlideIndex(0, 0), /: 0\./);
});
