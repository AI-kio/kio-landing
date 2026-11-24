import type { DemoAccess } from "../data/demo-projects";

/** Como o painel do Laboratório mostra o projeto. */
export type ProjectDemoView = { kind: "link"; url: string } | { kind: "live-chat" } | { kind: "soon" };

/**
 * Decide o que o painel mostra. Um projeto `live-chat` só ganha o chat quando o
 * bot está configurado; sem ele (site publicado sem bot), vira "Em breve".
 *
 * @example resolveProjectDemoView({ kind: "live-chat" }, false) // { kind: "soon" }
 */
export function resolveProjectDemoView(access: DemoAccess, chatAvailable: boolean): ProjectDemoView {
  if (access === null) return { kind: "soon" };
  if (access.kind === "live-chat" && !chatAvailable) return { kind: "soon" };
  return access;
}

/**
 * Etiqueta de status do painel, sempre honesta sobre o que está pronto.
 *
 * @example projectStatusLabel({ kind: "soon" }) // "Projeto demonstrativo"
 */
export function projectStatusLabel(view: ProjectDemoView): string {
  return view.kind === "soon" ? "Projeto demonstrativo" : "Teste ao vivo";
}
