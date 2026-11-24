import assert from "node:assert/strict";
import { test } from "node:test";
import {
  PENDING_WHATSAPP_HREF,
  buildWhatsappLink,
  normalizeBrazilianPhone,
  resolveWhatsappHref,
} from "./whatsapp-link.ts";

test("normalizeBrazilianPhone adiciona o código do país a um número formatado", () => {
  assert.equal(normalizeBrazilianPhone("(11) 91234-5678"), "5511912345678");
});

test("normalizeBrazilianPhone mantém número que já tem código do país", () => {
  assert.equal(normalizeBrazilianPhone("+55 11 91234-5678"), "5511912345678");
});

test("normalizeBrazilianPhone trata 55 como DDD quando faltam dígitos para ser código do país", () => {
  assert.equal(normalizeBrazilianPhone("55 99123-4567"), "5555991234567");
});

test("normalizeBrazilianPhone rejeita número curto citando o valor recebido", () => {
  assert.throws(() => normalizeBrazilianPhone("1234"), /"1234"/);
});

test("buildWhatsappLink codifica a mensagem inicial", () => {
  assert.equal(
    buildWhatsappLink("11912345678", "Oi, tudo bem?"),
    "https://wa.me/5511912345678?text=Oi%2C%20tudo%20bem%3F",
  );
});

test("resolveWhatsappHref devolve o marcador pendente quando permitido", () => {
  assert.equal(resolveWhatsappHref("", "Oi", true), PENDING_WHATSAPP_HREF);
});

test("resolveWhatsappHref falha com número vazio quando não é permitido", () => {
  assert.throws(() => resolveWhatsappHref(" ", "Oi", false), /contactPhone/);
});

test("resolveWhatsappHref monta o link quando há número", () => {
  assert.equal(
    resolveWhatsappHref("11912345678", "Oi", false),
    "https://wa.me/5511912345678?text=Oi",
  );
});
