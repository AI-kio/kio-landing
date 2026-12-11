/** Página legal pública, linkada no rodapé de todas as páginas. */
export interface LegalPageLink {
  /** Rota começando com "/", igual ao arquivo em src/pages. */
  path: string;
  /** Texto do link no rodapé. */
  footerLabel: string;
}

// A Meta exige estas três URLs públicas (sem noindex) para a análise do app
// do Tech Provider (app KioDemo), pedidas em 2026-12-11.
export const legalPageLinks: LegalPageLink[] = [
  { path: "/privacidade", footerLabel: "Privacidade" },
  { path: "/termos", footerLabel: "Termos de Serviço" },
  { path: "/exclusao-de-dados", footerLabel: "Exclusão de dados" },
];

/** Data exibida como "Atualizado em" nas três páginas. Mudar quando o texto mudar. */
export const legalPagesUpdatedOn: string = "11 de dezembro de 2026";
