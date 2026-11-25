import assert from "node:assert/strict";
import { test } from "node:test";
import { LOCAL_DEMO_CHAT_URL, resolveDemoChatUrl } from "./demo-chat.ts";

// Envio, marcação e avisos do chat são testados no AI-kio/kio-chat, de onde vem o widget.

test("resolveDemoChatUrl usa o bot local em desenvolvimento quando vazio", () => {
  assert.equal(resolveDemoChatUrl(" ", true), LOCAL_DEMO_CHAT_URL);
});

test("resolveDemoChatUrl esconde o chat no site publicado quando vazio", () => {
  assert.equal(resolveDemoChatUrl("", false), null);
});

test("resolveDemoChatUrl recusa endereço sem protocolo citando o valor", () => {
  assert.throws(() => resolveDemoChatUrl("bot.ye.com/web/chat", false), /"bot\.ye\.com\/web\/chat"/);
});
