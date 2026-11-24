/** Uma seção do carrossel: rótulo do menu e título do indicador lateral. */
export interface SlideSection {
  id: string;
  menuLabel: string;
  dotTitle: string;
}

// A ordem aqui é a ordem dos slides em pages/index.astro.
export const slideSections: SlideSection[] = [
  { id: "inicio", menuLabel: "Início", dotTitle: "Início" },
  { id: "o-que-fazemos", menuLabel: "O que fazemos", dotTitle: "O que fazemos" },
  { id: "laboratorio", menuLabel: "Laboratório", dotTitle: "Laboratório KIO" },
  { id: "sobre", menuLabel: "Sobre nós", dotTitle: "Sobre nós" },
  { id: "contato", menuLabel: "Contato", dotTitle: "Comece agora" },
];

/** Índice do slide de contato, alvo de todos os botões de chamada. */
export const CONTACT_SLIDE_INDEX: number = slideSections.findIndex((section) => section.id === "contato");
