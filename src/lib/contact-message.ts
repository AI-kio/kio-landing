/** Campos do formulário de contato. */
export interface ContactRequest {
  name: string;
  company: string;
  task: string;
}

/**
 * Monta a mensagem que já vai escrita no WhatsApp. O formulário não tem
 * back-end: enviar abre a conversa, para nenhum pedido se perder num "enviado" falso.
 *
 * @example buildContactMessage({ name: "Ana", company: "Clínica X", task: "Agenda" })
 * // "Oi! Sou Ana, da Clínica X.\nQuero delegar: Agenda"
 */
export function buildContactMessage(request: ContactRequest): string {
  const name = request.name.trim();
  const company = request.company.trim();
  const task = request.task.trim();
  if (name === "" || task === "") {
    throw new Error(
      `Contato incompleto: nome "${request.name}", tarefa "${request.task}". Esperado nome e tarefa preenchidos.`,
    );
  }
  const intro = company === "" ? `Oi! Sou ${name}.` : `Oi! Sou ${name}, da ${company}.`;
  return `${intro}\nQuero delegar: ${task}`;
}
