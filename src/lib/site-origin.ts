/**
 * Endereço público do site, sem barra no fim. Usa o domínio configurado; sem ele,
 * cai no endereço que a Vercel informa durante o build. Vazio quando não há nenhum.
 *
 * @example resolveSiteOrigin("", "ye.vercel.app") // "https://ye.vercel.app"
 */
export function resolveSiteOrigin(configuredUrl: string, vercelHost: string | undefined): string {
  const candidate = configuredUrl.trim() || (vercelHost ? `https://${vercelHost}` : "");
  if (candidate === "") return "";
  if (!/^https?:\/\/[^/\s]+/.test(candidate)) {
    throw new Error(`Endereço do site inválido: "${candidate}". Esperado URL completa, ex.: "https://seudominio.com.br".`);
  }
  return candidate.replace(/\/+$/, "");
}
