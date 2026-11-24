/** Dados da marca e contatos. As cores ficam em src/styles/global.css (@theme). */
export interface BrandProfile {
  /** Nome exibido no cabeçalho, no título da aba e no rodapé. */
  displayName: string;
  /** Primeiro nome usado no texto da seção "Sobre". */
  ownerFirstName: string;
  /** DDD + número, em qualquer formato: "(11) 91234-5678". Vazio = pendente. */
  contactPhone: string;
  /** Mensagem que já vai escrita quando a pessoa abre a conversa pelos botões. */
  contactOpeningMessage: string;
  /**
   * Rota `/web/chat` do bot da Kio (tenant `demo`), ex.: "https://bot.seudominio.com.br/web/chat".
   * Vazio: em `npm run dev` usa o bot local; no site publicado esconde o chat do Laboratório.
   */
  demoChatApiUrl: string;
  /** Opcional. Vazio esconde o e-mail do rodapé. */
  contactEmail: string;
  /** Opcional. Ex.: "https://seudominio.com.br". Vazio omite canonical e og:url. */
  siteUrl: string;
}

export const brandProfile: BrandProfile = {
  // Nome escolhido em 2026-11-23 (finalistas Voa e Kio); YE fica só como CNPJ.
  // Maiúsculo segue o template aprovado em 2026-11-24.
  displayName: "KIO",
  // O brief trata o dono por "Chida"; é o nome usado no texto do "Sobre".
  ownerFirstName: "Chida",
  contactPhone: "(11) 99981-5387",
  contactOpeningMessage:
    "Oi! Vi a página da KIO e quero conversar sobre um processo da minha empresa.",
  // Preencher quando o bot estiver na VPS (rota /web/chat liberada para o domínio da LP).
  demoChatApiUrl: "",
  contactEmail: "",
  siteUrl: "",
};
