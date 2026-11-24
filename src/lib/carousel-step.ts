/** -1 volta um slide, 0 fica, 1 avança. */
export type SlideStep = -1 | 0 | 1;

/** Medidas de rolagem interna do slide (ou de um elemento rolável dentro dele). */
export interface ScrollBox {
  scrollTop: number;
  clientHeight: number;
  scrollHeight: number;
}

// Valores do template aprovado: roda precisa somar 45px; dedo, andar 55px.
export const WHEEL_THRESHOLD_PX = 45;
export const SWIPE_THRESHOLD_PX = 55;
// Folga para arredondamento de subpixel do navegador.
const EDGE_SLACK_PX = 2;

/**
 * Diz se o slide já rolou até a borda na direção pedida, ou seja, se o gesto
 * pode trocar de slide em vez de rolar o conteúdo dele.
 *
 * @example isAtScrollEdge({ scrollTop: 0, clientHeight: 800, scrollHeight: 800 }, 1) // true
 */
export function isAtScrollEdge(box: ScrollBox, direction: SlideStep): boolean {
  if (direction === 0) return false;
  if (direction < 0) return box.scrollTop <= EDGE_SLACK_PX;
  return Math.ceil(box.scrollTop + box.clientHeight) >= box.scrollHeight - EDGE_SLACK_PX;
}

/**
 * Converte o deslocamento acumulado da roda do mouse em passo de slide.
 *
 * @example decideWheelStep(60) // 1
 */
export function decideWheelStep(accumulatedDeltaY: number): SlideStep {
  if (accumulatedDeltaY > WHEEL_THRESHOLD_PX) return 1;
  if (accumulatedDeltaY < -WHEEL_THRESHOLD_PX) return -1;
  return 0;
}

/**
 * Converte um arrasto de dedo (início menos fim, em px) em passo de slide.
 *
 * @example decideSwipeStep(80) // 1 (dedo subiu: avança)
 */
export function decideSwipeStep(startMinusEndY: number): SlideStep {
  if (startMinusEndY > SWIPE_THRESHOLD_PX) return 1;
  if (startMinusEndY < -SWIPE_THRESHOLD_PX) return -1;
  return 0;
}

/**
 * Próximo índice válido, sem sair da primeira nem da última seção.
 *
 * @example clampSlideIndex(5, 5) // 4
 */
export function clampSlideIndex(index: number, slideCount: number): number {
  if (slideCount <= 0) throw new Error(`Quantidade de slides inválida: ${slideCount}. Esperado inteiro maior que 0.`);
  return Math.min(Math.max(index, 0), slideCount - 1);
}
