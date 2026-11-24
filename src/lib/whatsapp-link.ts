/** Destino usado nos botões enquanto o telefone ainda não foi preenchido (só em desenvolvimento). */
export const PENDING_WHATSAPP_HREF = "#contato-pendente";

/**
 * Converte um telefone brasileiro digitado em qualquer formato para o padrão do wa.me.
 *
 * @example normalizeBrazilianPhone("(11) 91234-5678") // "5511912345678"
 */
export function normalizeBrazilianPhone(rawNumber: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  // 12-13 dígitos começando em 55 já trazem o código do país. Com 10-11 dígitos,
  // um "55" inicial é o DDD do Rio Grande do Sul, então ainda falta o código do país.
  if (/^55\d{10,11}$/.test(digits)) return digits;
  if (/^\d{10,11}$/.test(digits)) return `55${digits}`;
  throw new Error(
    `Telefone de contato inválido: "${rawNumber}". Esperado DDD + número, ex.: "(11) 91234-5678" ou "5511912345678".`,
  );
}

/**
 * Monta o link que abre a conversa no WhatsApp com a mensagem já escrita.
 *
 * @example buildWhatsappLink("11912345678", "Oi!") // "https://wa.me/5511912345678?text=Oi!"
 */
export function buildWhatsappLink(
  rawNumber: string,
  openingMessage: string,
): string {
  const phone = normalizeBrazilianPhone(rawNumber);
  return `https://wa.me/${phone}?text=${encodeURIComponent(openingMessage)}`;
}

/**
 * Decide o destino dos botões de contato. Número vazio só é tolerado quando
 * `allowPending` é verdadeiro, para a página nunca ser publicada sem contato.
 *
 * @example resolveWhatsappHref("", "Oi!", true) // "#contato-pendente"
 */
export function resolveWhatsappHref(
  rawNumber: string,
  openingMessage: string,
  allowPending: boolean,
): string {
  if (rawNumber.trim() !== "") return buildWhatsappLink(rawNumber, openingMessage);
  if (allowPending) return PENDING_WHATSAPP_HREF;
  throw new Error(
    `Telefone vazio em src/config/brand.ts (contactPhone: "${rawNumber}"). Esperado DDD + número, ex.: "(11) 91234-5678".`,
  );
}
