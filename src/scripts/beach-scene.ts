import { spellPixels } from "../lib/pixel-glyphs";

// Cenário da praia em pixel art (esboço do usuário, template de 2026-11-24).
// Resolução baixa de propósito: 180 linhas esticadas com image-rendering: pixelated.
const PIXEL_ROWS = 180;
const TIME_STEP = 0.035;

interface BeachFrame {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
}

function paint(frame: BeachFrame, x: number, y: number, w: number, h: number, color: string): void {
  frame.ctx.fillStyle = color;
  frame.ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
}

function drawSky(frame: BeachFrame): void {
  const { width, height, time } = frame;
  paint(frame, 0, 0, width, height, "#EBF5FB");
  paint(frame, 0, height * 0.44, width, 14, "#F5FAFE");
  const sunX = width * 0.82;
  const sunY = height * 0.18;
  paint(frame, sunX - 7, sunY - 7, 14, 14, "#FEF9C3");
  paint(frame, sunX - 5, sunY - 5, 10, 10, "#FDE047");
  const cloudShift = Math.sin(time * 0.25) * 6;
  paint(frame, width * 0.55 + cloudShift, 22, 22, 4, "#FFFFFF");
  paint(frame, width * 0.57 + cloudShift, 19, 14, 3, "#FFFFFF");
}

function drawSea(frame: BeachFrame): void {
  const { width, height, time } = frame;
  const horizonY = Math.floor(height * 0.48);
  paint(frame, 0, horizonY, width, height - horizonY, "#38BDF8");
  paint(frame, 0, horizonY, width, 12, "#0EA5E9");
  drawSunGlints(frame, horizonY);
  for (let wave = 0; wave < 6; wave++) {
    const waveY = horizonY + 10 + wave * 11;
    const startX = Math.floor(width * 0.35 + wave * 15 + Math.sin(time + wave) * 6);
    paint(frame, startX, waveY, 24, 1, "#7DD3FC");
    paint(frame, startX + 6, waveY + 1, 14, 1, "#E0F2FE");
  }
}

function drawSunGlints(frame: BeachFrame, horizonY: number): void {
  const { width, height, time } = frame;
  const sunX = width * 0.82;
  for (let glint = 0; glint < 14; glint++) {
    if (Math.sin(time * 2 + glint) <= 0.1) continue;
    const glintX = sunX - 24 + ((glint * 19 + Math.floor(time * 8)) % 48);
    const glintY = horizonY + 4 + ((glint * 5) % (height - horizonY - 25));
    paint(frame, glintX, glintY, 3, 1, "#E0F2FE");
  }
}

function drawShore(frame: BeachFrame): void {
  const { width, height, time } = frame;
  const tide = Math.sin(time * 1.4) * 3.5;
  for (let x = 0; x < width; x++) {
    const progress = x / width;
    const shoreY = Math.floor(height * 0.62 + progress * height * 0.26 + Math.sin(progress * Math.PI * 1.3) * 8 + tide);
    paint(frame, x, shoreY - 2, 1, 2, "#FFFFFF");
    paint(frame, x, shoreY, 1, 2, "#BAE6FD");
    paint(frame, x, shoreY + 2, 1, 5, "#E5C687");
    paint(frame, x, shoreY + 7, 1, height - shoreY, "#F5E6C4");
    if (x % 17 === 0 && shoreY + 14 < height) paint(frame, x, shoreY + 14, 3, 1, "#E8D3A3");
  }
}

function drawTrunk(frame: BeachFrame, baseX: number, topY: number, baseY: number, sway: number): void {
  const trunkHeight = baseY - topY;
  for (let row = 0; row < trunkHeight; row++) {
    const fromTop = row / trunkHeight;
    const curveX = Math.pow(1 - fromTop, 1.6) * 8 + (1 - fromTop) * sway;
    const color = Math.floor(row / 4) % 2 === 0 ? "#78553A" : "#8C6546";
    paint(frame, baseX + curveX, topY + row, 3 + Math.floor(fromTop * 2.5), 1, color);
  }
}

const FRONDS = [
  { angle: -2.5, length: 24, droop: 0.28 },
  { angle: -1.6, length: 21, droop: 0.2 },
  { angle: -0.35, length: 28, droop: 0.24 },
  { angle: 0.45, length: 25, droop: 0.32 },
  { angle: 2.6, length: 20, droop: 0.35 },
];

function drawFronds(frame: BeachFrame, crownX: number, crownY: number): void {
  FRONDS.forEach((frond, index) => {
    const angle = frond.angle + Math.sin(frame.time * 1.5 + index) * 0.08;
    for (let step = 0; step < frond.length; step++) {
      const leafX = crownX + Math.cos(angle) * step;
      const leafY = crownY + Math.sin(angle) * step + Math.pow(step * 0.22, 2) * frond.droop;
      paint(frame, leafX, leafY, 2, 2, "#059669");
      if (step > 3 && step % 2 === 0) paint(frame, leafX, leafY + 2, 1, Math.sin((step / frond.length) * Math.PI) * 5, "#10B981");
    }
  });
}

function drawPalm(frame: BeachFrame): void {
  const { width, height, time } = frame;
  const baseX = Math.floor(width * 0.2);
  const topY = Math.floor(height * 0.26);
  const sway = Math.sin(time * 1.1) * 2.2;
  drawTrunk(frame, baseX, topY, Math.floor(height * 0.72), sway);
  const crownX = baseX + 8 + sway;
  drawFronds(frame, crownX, topY);
  // Depois das folhas, acima e à direita da folha que sobe: antes ela cortava o K.
  spellPixels("KIO", crownX + 4, topY - 18).forEach(([x, y]) => paint(frame, x, y, 1, 1, "#0F172A"));
  paint(frame, crownX - 1, topY + 1, 2, 2, "#5C3D28");
  paint(frame, crownX + 2, topY + 2, 2, 2, "#5C3D28");
}

function drawBeach(frame: BeachFrame): void {
  drawSky(frame);
  drawSea(frame);
  drawShore(frame);
  drawPalm(frame);
}

function fitCanvas(canvas: HTMLCanvasElement): void {
  canvas.height = PIXEL_ROWS;
  canvas.width = Math.max(160, Math.round(PIXEL_ROWS * (window.innerWidth / window.innerHeight)));
}

/**
 * Liga a praia animada no canvas do início. Para quando o início sai da tela ou a
 * aba fica oculta; com movimento reduzido, desenha um quadro só.
 *
 * @example startBeachScene(document.querySelector("canvas")!);
 */
export function startBeachScene(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let time = 0;
  let visible = true;
  const renderOnce = (): void => drawBeach({ ctx, width: canvas.width, height: canvas.height, time });
  const loop = (): void => {
    if (visible && !document.hidden) {
      time += TIME_STEP;
      renderOnce();
    }
    requestAnimationFrame(loop);
  };
  fitCanvas(canvas);
  window.addEventListener("resize", () => (fitCanvas(canvas), renderOnce()));
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(canvas);
  if (reduceMotion) renderOnce();
  else requestAnimationFrame(loop);
}

const beachCanvas = document.querySelector<HTMLCanvasElement>("[data-beach-canvas]");
if (beachCanvas) startBeachScene(beachCanvas);
