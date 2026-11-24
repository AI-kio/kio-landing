import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CHAT_FAILURE_NOTICE,
  CHAT_LIMIT_NOTICE,
  LOCAL_DEMO_CHAT_URL,
  renderChatMarkup,
  requestBotReply,
  resolveDemoChatUrl,
} from "./demo-chat.ts";

/** Bot falso: devolve a resposta configurada e guarda o que recebeu. */
class FakeBotEndpoint {
  receivedBodies: unknown[] = [];
  readonly status: number;
  readonly body: unknown;

  // Sem "parameter properties": o `node --test` só remove tipos, não transforma o TS.
  constructor(status: number, body: unknown) {
    this.status = status;
    this.body = body;
  }

  fetch = async (_url: string, init: RequestInit): Promise<Response> => {
    this.receivedBodies.push(JSON.parse(String(init.body)));
    return new Response(JSON.stringify(this.body), { status: this.status });
  };
}

/** Rede fora do ar: `fetch` rejeita, como faz o navegador. */
class OfflineNetwork {
  fetch = async (): Promise<Response> => {
    throw new TypeError("Failed to fetch");
  };
}

test("resolveDemoChatUrl usa o bot local em desenvolvimento quando vazio", () => {
  assert.equal(resolveDemoChatUrl(" ", true), LOCAL_DEMO_CHAT_URL);
});

test("resolveDemoChatUrl esconde o chat no site publicado quando vazio", () => {
  assert.equal(resolveDemoChatUrl("", false), null);
});

test("resolveDemoChatUrl recusa endereço sem protocolo citando o valor", () => {
  assert.throws(() => resolveDemoChatUrl("bot.ye.com/web/chat", false), /"bot\.ye\.com\/web\/chat"/);
});

test("renderChatMarkup escapa HTML vindo do modelo", () => {
  assert.equal(renderChatMarkup('<img src=x onerror="alert(1)">'), "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
});

test("renderChatMarkup converte negrito e itálico do WhatsApp", () => {
  assert.equal(renderChatMarkup("*Prazo*: _2 a 6_ semanas"), "<strong>Prazo</strong>: <em>2 a 6</em> semanas");
});

test("requestBotReply envia sessão e mensagem e devolve a resposta", async () => {
  const bot = new FakeBotEndpoint(200, { reply: "Oi!" });
  const outcome = await requestBotReply(bot.fetch, LOCAL_DEMO_CHAT_URL, "sessao-123", "Quanto custa?");
  assert.deepEqual(outcome, { ok: true, reply: "Oi!" });
  assert.deepEqual(bot.receivedBodies, [{ session_id: "sessao-123", message: "Quanto custa?" }]);
});

test("requestBotReply avisa do limite quando o bot responde 429", async () => {
  const outcome = await requestBotReply(new FakeBotEndpoint(429, {}).fetch, LOCAL_DEMO_CHAT_URL, "s", "oi");
  assert.deepEqual(outcome, { ok: false, notice: CHAT_LIMIT_NOTICE });
});

test("requestBotReply vira aviso quando a rede falha ou a resposta vem vazia", async () => {
  const offline = await requestBotReply(new OfflineNetwork().fetch, LOCAL_DEMO_CHAT_URL, "s", "oi");
  const empty = await requestBotReply(new FakeBotEndpoint(200, { reply: "" }).fetch, LOCAL_DEMO_CHAT_URL, "s", "oi");
  assert.deepEqual([offline, empty], [
    { ok: false, notice: CHAT_FAILURE_NOTICE },
    { ok: false, notice: CHAT_FAILURE_NOTICE },
  ]);
});
