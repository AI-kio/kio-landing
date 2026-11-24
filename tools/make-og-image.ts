// Gera public/og-image.png (1200x630), a prévia que aparece quando o link é
// colado em conversas e redes. Fotografa o início da página rodando, então a
// prévia sempre acompanha o visual. Com `npm run dev` ligado:
//   CHROME_PATH=/caminho/do/chrome node tools/make-og-image.ts [url]
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";

const IMAGE_WIDTH = 1200;
const IMAGE_HEIGHT = 630;
const projectRoot = resolve(import.meta.dirname, "..");
const pageUrl = process.argv[2] ?? "http://localhost:4321/";

function renderPng(url: string, pngPath: string): void {
  const chromePath = process.env.CHROME_PATH;
  if (!chromePath) {
    throw new Error(`CHROME_PATH vazio: "${chromePath}". Esperado caminho de um Chrome ou Chromium, ex.: "/usr/bin/chromium".`);
  }
  const flags = ["--headless=new", "--no-sandbox", "--hide-scrollbars", "--force-device-scale-factor=1"];
  // O orçamento de tempo deixa as fontes carregarem e a praia desenhar alguns quadros.
  const shot = [`--window-size=${IMAGE_WIDTH},${IMAGE_HEIGHT}`, "--virtual-time-budget=3000", `--screenshot=${pngPath}`, url];
  execFileSync(chromePath, [...flags, ...shot], { stdio: "ignore" });
}

renderPng(pageUrl, join(projectRoot, "public/og-image.png"));
console.log("public/og-image.png gerado");
