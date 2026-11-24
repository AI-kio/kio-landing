/** Uma pergunta frequente da seção de contato. */
export interface FaqEntry {
  question: string;
  answer: string;
}

export const faqEntries: FaqEntry[] = [
  { question: "Quanto custa?", answer: "Depende do escopo. A proposta sai com preço fechado depois da primeira conversa." },
  { question: "Quanto tempo leva?", answer: "A maioria dos projetos fica entre 2 e 6 semanas." },
  {
    question: "Meus dados ficam seguros?",
    answer: "Sim. Os dados da sua empresa não são usados para treinar modelos, e os acessos ficam sob o seu controle.",
  },
  { question: "E depois da entrega?", answer: "Você tem 30 dias de suporte incluídos. Manutenção mensal é opcional." },
  { question: "A solução fica comigo?", answer: "Sim, o código e os acessos são seus." },
];
