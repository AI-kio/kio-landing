/** Ícone do cartão, desenhado em ServiceIcon.astro. */
export type ServiceIconName = "agent" | "document" | "system";

/** Um cartão da seção "O que fazemos". */
export interface ServiceOffer {
  icon: ServiceIconName;
  title: string;
  detail: string;
  /** Rodapé do cartão: o que o serviço faz, nunca número não medido. */
  footnote: string;
  /** Cor de destaque do cartão (template: azul, areia, âmbar). */
  tone: "ocean" | "sand" | "amber";
}

export const serviceOffers: ServiceOffer[] = [
  {
    icon: "agent",
    title: "Agentes e assistentes de IA",
    detail:
      "Sistemas que entendem pedidos, consultam os dados da sua empresa e executam tarefas: responder, triar, preencher, encaminhar.",
    footnote: "Atende a qualquer hora",
    tone: "ocean",
  },
  {
    icon: "document",
    title: "IA para documentos e dados",
    detail:
      "Leitura de contratos, notas, planilhas e e-mails, com as informações extraídas e organizadas onde você precisa.",
    footnote: "Chega de copiar e colar",
    tone: "sand",
  },
  {
    icon: "system",
    title: "Sistemas com IA embutida",
    detail:
      "Painéis e sistemas internos feitos para o seu processo, com IA nas partes em que ela economiza tempo.",
    footnote: "Feito para o seu processo",
    tone: "amber",
  },
];
