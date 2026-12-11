/** Identificação jurídica exibida no rodapé, igual ao cartão CNPJ. */
export interface LegalEntity {
  /** Razão social, sem abreviar. */
  registeredName: string;
  /** Com pontuação: "00.000.000/0000-00". */
  cnpj: string;
  /** Endereço da sede em uma linha. */
  registeredAddress: string;
}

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
  /** Empresa responsável pelo site. */
  legalEntity: LegalEntity;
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
  // Confirmado pelo Chida em 2026-12-11; é o contato das páginas legais (Meta).
  contactEmail: "kiotechnologyy@gmail.com",
  siteUrl: "https://kiotechnology.com.br",
  // A Meta rejeitou a verificação da empresa em 2026-12-04; o site só mostrava a
  // marca, sem nada que o ligasse ao CNPJ. Manter igual ao cadastro da Receita.
  legalEntity: {
    registeredName: "W CHIDA DE OLIVEIRA",
    cnpj: "68.743.744/0001-30",
    registeredAddress:
      "Av. Vereador Dário Marsíglia, 402, Edif. Gomes, Andar 2, Sala 3, Tabuleiro do Martins, Maceió/AL, CEP 57081-015",
  },
};
