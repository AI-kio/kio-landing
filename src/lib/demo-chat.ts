/**
 * Assistente local da Kio (tenant `demo`, ver AI-kio/kio-chat), usado só em `npm run dev`. Porta 8001 e
 * não 8000: a 8000 fica com o bot da Clínica Aurora (piloto), que tem outra identidade.
 */
export const LOCAL_DEMO_CHAT_URL = "http://localhost:8001/web/chat";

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
