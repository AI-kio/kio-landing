import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveSiteOrigin } from "./site-origin.ts";

test("resolveSiteOrigin prefere o domínio configurado e tira a barra final", () => {
  assert.equal(resolveSiteOrigin("https://ye.com.br/", "ye.vercel.app"), "https://ye.com.br");
});

test("resolveSiteOrigin usa o endereço da Vercel quando não há domínio", () => {
  assert.equal(resolveSiteOrigin("", "ye.vercel.app"), "https://ye.vercel.app");
});

test("resolveSiteOrigin devolve vazio sem nenhuma das duas fontes", () => {
  assert.equal(resolveSiteOrigin("", undefined), "");
});

test("resolveSiteOrigin rejeita domínio sem protocolo citando o valor", () => {
  assert.throws(() => resolveSiteOrigin("ye.com.br", undefined), /"ye.com.br"/);
});
