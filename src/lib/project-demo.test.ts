import assert from "node:assert/strict";
import { test } from "node:test";
import { projectStatusLabel, resolveProjectDemoView } from "./project-demo.ts";

test("projeto sem demonstração vira Em breve", () => {
  assert.deepEqual(resolveProjectDemoView(null, true), { kind: "soon" });
});

test("projeto com chat mostra o chat quando o bot está configurado", () => {
  assert.deepEqual(resolveProjectDemoView({ kind: "live-chat" }, true), { kind: "live-chat" });
});

test("projeto com chat vira Em breve sem bot configurado", () => {
  assert.deepEqual(resolveProjectDemoView({ kind: "live-chat" }, false), { kind: "soon" });
});

test("projeto com link mantém o link mesmo sem chat", () => {
  const access = { kind: "link", url: "https://demo.example" } as const;
  assert.deepEqual(resolveProjectDemoView(access, false), access);
});

test("status é Projeto demonstrativo sem demo e Teste ao vivo com demo", () => {
  assert.equal(projectStatusLabel({ kind: "soon" }), "Projeto demonstrativo");
  assert.equal(projectStatusLabel({ kind: "live-chat" }), "Teste ao vivo");
});
