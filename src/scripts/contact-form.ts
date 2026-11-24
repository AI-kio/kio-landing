import { buildContactMessage } from "../lib/contact-message";
import { buildWhatsappLink } from "../lib/whatsapp-link";

function readField(form: HTMLFormElement, name: string): string {
  const value = new FormData(form).get(name);
  return typeof value === "string" ? value : "";
}

/**
 * Liga o formulário de contato: ao enviar, abre o WhatsApp com a mensagem pronta.
 *
 * @example startContactForm(document.querySelector("form[data-contact-form]")!);
 */
export function startContactForm(form: HTMLFormElement): void {
  const phoneDigits = form.dataset.contactPhone ?? "";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (phoneDigits === "") return;
    const message = buildContactMessage({
      name: readField(form, "name"),
      company: readField(form, "company"),
      task: readField(form, "task"),
    });
    window.open(buildWhatsappLink(phoneDigits, message), "_blank", "noopener");
  });
}

const contactForm = document.querySelector<HTMLFormElement>("form[data-contact-form]");
if (contactForm) startContactForm(contactForm);
