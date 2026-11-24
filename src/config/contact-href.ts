import { resolveWhatsappHref } from "../lib/whatsapp-link";
import { brandProfile } from "./brand";

// Telefone vazio passa em `npm run dev` e quando ALLOW_PENDING_CONTACT=1 (usado só
// para conferir o build antes de o contato existir). No build normal, falha.
const allowPendingContact: boolean =
  import.meta.env.DEV || process.env.ALLOW_PENDING_CONTACT === "1";

/** Destino único de todos os botões de contato da página. */
export const contactHref: string = resolveWhatsappHref(
  brandProfile.contactPhone,
  brandProfile.contactOpeningMessage,
  allowPendingContact,
);
