import assert from "node:assert/strict";
import { test } from "node:test";
import { brandProfile } from "./brand.ts";

/** Dígito verificador do CNPJ: pesos de 2 a 9, da direita para a esquerda. */
function cnpjCheckDigit(digits: string): number {
  const weightedSum = [...digits].reverse().reduce((sum, digit, index) => sum + Number(digit) * (2 + (index % 8)), 0);
  const remainder = weightedSum % 11;
  return remainder < 2 ? 0 : 11 - remainder;
}

test("o CNPJ do rodapé tem formato e dígitos verificadores válidos", () => {
  const { cnpj } = brandProfile.legalEntity;
  assert.match(cnpj, /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/);
  const digits = cnpj.replace(/\D/g, "");
  const firstDigit = cnpjCheckDigit(digits.slice(0, 12));
  assert.equal(digits.slice(12), `${firstDigit}${cnpjCheckDigit(digits.slice(0, 12) + firstDigit)}`);
});

test("o site identifica a empresa com razão social e endereço", () => {
  assert.notEqual(brandProfile.legalEntity.registeredName, "");
  assert.match(brandProfile.legalEntity.registeredAddress, /CEP \d{5}-\d{3}$/);
});

test("as páginas legais têm um e-mail de contato preenchido", () => {
  assert.match(brandProfile.contactEmail, /^[^@\s]+@[^@\s]+\.[a-z]+$/);
});
