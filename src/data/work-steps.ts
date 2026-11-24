/** Uma etapa de "Como trabalhamos" (seção Sobre). */
export interface WorkStep {
  title: string;
  detail: string;
  tone: "ocean" | "sand" | "amber";
}

export const workSteps: WorkStep[] = [
  { title: "01. Conversa", detail: "Você conta o problema, sem custo. Sem jargão técnico e sem painel confuso.", tone: "ocean" },
  {
    title: "02. Proposta",
    detail: "Escopo, prazo e preço fechados, por escrito, desenhados em volta do gargalo da sua operação.",
    tone: "sand",
  },
  {
    title: "03. Entrega",
    detail: "Você acompanha a solução funcionando toda semana e tem 30 dias de ajustes depois da entrega.",
    tone: "amber",
  },
];
