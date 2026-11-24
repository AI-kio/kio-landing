import assert from "node:assert/strict";
import { test } from "node:test";
import { buildContactMessage } from "./contact-message.ts";

test("mensagem junta nome, empresa e tarefa", () => {
  assert.equal(
    buildContactMessage({ name: " Ana ", company: "Clínica X", task: "Responder orçamentos" }),
    "Oi! Sou Ana, da Clínica X.\nQuero delegar: Responder orçamentos",
  );
});

test("empresa vazia some da apresentação", () => {
  assert.equal(buildContactMessage({ name: "Ana", company: " ", task: "Agenda" }), "Oi! Sou Ana.\nQuero delegar: Agenda");
});

test("sem tarefa é erro citando os valores", () => {
  assert.throws(() => buildContactMessage({ name: "Ana", company: "", task: "  " }), /tarefa "  "/);
});
