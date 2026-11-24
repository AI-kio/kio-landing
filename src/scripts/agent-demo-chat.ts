import { renderChatMarkup, requestBotReply } from "../lib/demo-chat";

const SESSION_STORAGE_KEY = "kio-agent-demo-session";

interface AgentDemoElements {
  root: HTMLElement;
  messages: HTMLElement;
  form: HTMLFormElement;
  input: HTMLTextAreaElement;
  send: HTMLButtonElement;
}

// Mantém a mesma conversa ao recarregar a aba; storage bloqueado só faz perder o histórico.
function readSessionId(): string {
  try {
    const stored = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (stored) return stored;
    const created = crypto.randomUUID();
    sessionStorage.setItem(SESSION_STORAGE_KEY, created);
    return created;
  } catch {
    return crypto.randomUUID();
  }
}

function findAgentDemoElements(): AgentDemoElements | null {
  const root = document.querySelector<HTMLElement>("[data-demo-chat]");
  if (!root) return null;
  const pick = <T extends Element>(selector: string): T => root.querySelector<T>(selector)!;
  return {
    root,
    messages: pick<HTMLElement>("[data-chat-messages]"),
    form: pick<HTMLFormElement>("[data-chat-form]"),
    input: pick<HTMLTextAreaElement>("[data-chat-input]"),
    send: pick<HTMLButtonElement>("[data-chat-send]"),
  };
}

function appendBubble(chat: AgentDemoElements, side: "visitor" | "bot" | "notice", html: string): HTMLElement {
  const bubble = document.createElement("p");
  bubble.className = `chat-bubble chat-bubble--${side}`;
  bubble.innerHTML = html;
  chat.messages.append(bubble);
  chat.messages.scrollTop = chat.messages.scrollHeight;
  return bubble;
}

async function sendVisitorMessage(chat: AgentDemoElements, apiUrl: string, sessionId: string): Promise<void> {
  const text = chat.input.value.trim();
  if (text === "" || chat.send.disabled) return;
  chat.input.value = "";
  appendBubble(chat, "visitor", renderChatMarkup(text));
  const typing = appendBubble(chat, "bot", "digitando…");
  typing.classList.add("chat-bubble--typing");
  chat.send.disabled = true;
  const outcome = await requestBotReply(fetch, apiUrl, sessionId, text);
  typing.remove();
  appendBubble(chat, outcome.ok ? "bot" : "notice", renderChatMarkup(outcome.ok ? outcome.reply : outcome.notice));
  chat.send.disabled = false;
}

function bindSuggestions(chat: AgentDemoElements): void {
  chat.root.querySelectorAll<HTMLButtonElement>("[data-chat-suggestion]").forEach((suggestion) => {
    suggestion.addEventListener("click", () => {
      chat.input.value = suggestion.dataset.chatSuggestion ?? "";
      chat.form.requestSubmit();
    });
  });
}

function bindAgentDemoEvents(chat: AgentDemoElements, apiUrl: string): void {
  const sessionId = readSessionId();
  chat.form.addEventListener("submit", (event) => {
    event.preventDefault();
    void sendVisitorMessage(chat, apiUrl, sessionId);
  });
  chat.input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    chat.form.requestSubmit();
  });
  bindSuggestions(chat);
}

/**
 * Liga a demo do agente no rodapé, se ela estiver na página.
 *
 * @example initAgentDemoChat();
 */
export function initAgentDemoChat(): void {
  const chat = findAgentDemoElements();
  const apiUrl = chat?.root.dataset.chatUrl;
  if (!chat || !apiUrl) return;
  bindAgentDemoEvents(chat, apiUrl);
}

initAgentDemoChat();
