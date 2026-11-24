/**
 * Como o visitante vê o projeto funcionando:
 * - `link`: abre uma URL em nova aba;
 * - `live-chat`: chat com o bot da Kio dentro do painel do Laboratório;
 * - `null`: sem demonstração ainda.
 *
 * O chat fala com o bot da Kio (tenant `demo`), nunca com o da Clínica Aurora,
 * que é o piloto e tem outra identidade (correção de 2026-11-23).
 */
export type DemoAccess = { kind: "link"; url: string } | { kind: "live-chat" } | null;

/** Uma etapa do "Como roda nos bastidores". */
export interface BlueprintStep {
  label: string;
  text: string;
}

/** Um projeto do Laboratório. Para adicionar um, inclua um objeto na lista abaixo. */
export interface DemoProject {
  slug: string;
  title: string;
  /** Etiqueta curta do botão da lista. */
  category: string;
  /** Uma linha no botão da lista. */
  summary: string;
  /** Parágrafo do painel: o problema e como a solução resolve. */
  description: string;
  steps: [BlueprintStep, BlueprintStep, BlueprintStep];
  /** O que já está pronto e dá para conferir. Só fatos, nada de número não medido. */
  highlights: string[];
  demoAccess: DemoAccess;
}

export const demoProjects: DemoProject[] = [
  {
    slug: "assistente-atendimento-ia",
    title: "Assistente de atendimento com IA",
    category: "Atendimento",
    summary: "Responde clientes com base nos documentos da empresa.",
    description:
      "A equipe perde horas respondendo as mesmas perguntas, e um chatbot genérico inventa preço e promete o que o negócio não faz. Este assistente responde só com base nos documentos da empresa e passa o contato de uma pessoa quando o cliente quer avançar.",
    steps: [
      { label: "1. Pergunta", text: "O cliente pergunta no site ou no WhatsApp, a qualquer hora." },
      { label: "2. IA KIO", text: "Procura a resposta nos documentos da empresa e escreve com naturalidade." },
      { label: "3. Ação", text: "Responde ou passa o contato de uma pessoa quando o cliente quer avançar." },
    ],
    highlights: [
      // "no idioma do cliente" fica de fora até ser confirmado no Claude: o qwen 7b falhou nisso.
      "Não inventa preço nem prazo",
      "Recusa assuntos fora do negócio",
      "Limite de uso para o custo não sair do controle",
    ],
    demoAccess: { kind: "live-chat" },
  },
  {
    slug: "agendamento-inteligente",
    title: "Agendamento inteligente com painel",
    category: "Agenda & Painel",
    summary: "O cliente agenda pelo WhatsApp e o negócio acompanha num painel.",
    description:
      "Agenda em planilha gera horário duplicado e falta sem aviso. Aqui o cliente pede o horário pelo WhatsApp, a IA confere serviços e horários livres, e a dona acompanha o dia inteiro num painel.",
    steps: [
      { label: "1. Pedido", text: "O cliente pede um horário pelo WhatsApp." },
      { label: "2. IA KIO", text: "Confere serviços e horários livres e sugere opções." },
      { label: "3. Ação", text: "Marca o horário e a dona acompanha tudo no painel." },
    ],
    highlights: [],
    demoAccess: null,
  },
  {
    slug: "leitor-de-notas",
    title: "Leitor de notas e compras",
    category: "Notas & Documentos",
    summary: "Notas de fornecedor viram linhas na sua planilha.",
    description:
      "Digitar nota fiscal e boleto à mão toma tempo e gera erro. Você encaminha o PDF ou o XML do fornecedor e a IA extrai itens, valores e vencimentos para a sua planilha ou sistema.",
    steps: [
      { label: "1. Entrada", text: "PDF ou XML da nota, por e-mail ou WhatsApp." },
      { label: "2. IA KIO", text: "Lê itens, impostos e vencimentos e aponta o que não bate com o pedido." },
      { label: "3. Ação", text: "Organiza tudo na sua planilha ou sistema." },
    ],
    highlights: [],
    demoAccess: null,
  },
];
