import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { legalPageLinks } from "./legal-pages.ts";

test("cada link legal do rodapé tem a página correspondente em src/pages", () => {
  for (const { path } of legalPageLinks) {
    const pageFile = new URL(`../pages${path}.astro`, import.meta.url);
    assert.ok(existsSync(pageFile), `rota ${path} sem src/pages${path}.astro`);
  }
});
