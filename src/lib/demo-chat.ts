/**
 * Bot local da Kio (tenant `demo`), usado só em `npm run dev`. Porta 8001 e não 8000:
 * a 8000 fica com o bot da Clínica Aurora (piloto), que tem outra identidade.
 */
export const LOCAL_DEMO_CHAT_URL = "http://localhost:8001/web/chat";

export const CHAT_LIMIT_NOTICE =
  "Você mandou muitas mensagens em pouco tempo. Tente de novo mais tarde ou fale direto pelo WhatsApp.";
export const CHAT_FAILURE_NOTICE =
  "Não consegui responder agora. Tente de novo em instantes ou fale direto pelo WhatsApp.";

/** Resultado de uma pergunta: a resposta do bot ou um aviso para mostrar no lugar. */
export type BotReplyOutcome = { ok: true; reply: string } | { ok: false; notice: string };

/** O pedaço do `fetch` que o chat usa; os testes passam um falso. */
export type ChatFetch = (url: string, init: RequestInit) => Promise<Response>;

/**
 * Decide para onde o chat manda as mensagens. Vazio esconde o chat no site publicado;
 * em desenvolvimento cai no bot local.
 *
 * @example resolveDemoChatUrl("", true) // "http://localhost:8001/web/chat"
 */
export function resolveDemoChatUrl(configuredUrl: string, isDev: boolean): string | null {
  const candidate = configuredUrl.trim();
  if (candidate === "") return isDev ? LOCAL_DEMO_CHAT_URL : null;
  if (!/^https?:\/\/[^/\s]+\/\S*$/.test(candidate)) {
    throw new Error(
      `Endereço do chat inválido: "${configuredUrl}". Esperado URL completa, ex.: "https://bot.seudominio.com.br/web/chat".`,
    );
  }
  return candidate;
}

function escapeHtml(text: string): string {
  const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return text.replace(/[&<>"']/g, (char) => entities[char] ?? char);
}

/**
 * Escapa o texto do bot e aplica a marcação do WhatsApp (*negrito* e _itálico_).
 * Escapar primeiro garante que nada vindo do modelo vire HTML de verdade.
 *
 * @example renderChatMarkup("*Prazo* <b>") // "<strong>Prazo</strong> &lt;b&gt;"
 */
export function renderChatMarkup(text: string): string {
  return escapeHtml(text)
    .replace(/\*([^*\n]+)\*/g, "<strong>$1</strong>")
    .replace(/(^|\s)_([^_\n]+)_(?=\s|$|[.,!?])/g, "$1<em>$2</em>");
}

/**
 * Manda a pergunta ao bot. Nunca lança: erro de rede ou HTTP vira aviso amigável.
 *
 * @example await requestBotReply(fetch, url, "uuid-da-sessao", "Quanto custa?")
 */
export async function requestBotReply(
  fetchFn: ChatFetch,
  url: string,
  sessionId: string,
  message: string,
): Promise<BotReplyOutcome> {
  try {
    const response = await fetchFn(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sessionId, message }),
    });
    if (response.status === 429) return { ok: false, notice: CHAT_LIMIT_NOTICE };
    if (!response.ok) return { ok: false, notice: CHAT_FAILURE_NOTICE };
    const payload: unknown = await response.json();
    return readReply(payload);
  } catch {
    return { ok: false, notice: CHAT_FAILURE_NOTICE };
  }
}

function readReply(payload: unknown): BotReplyOutcome {
  const reply = (payload as { reply?: unknown } | null)?.reply;
  if (typeof reply !== "string" || reply.trim() === "") return { ok: false, notice: CHAT_FAILURE_NOTICE };
  return { ok: true, reply };
}
