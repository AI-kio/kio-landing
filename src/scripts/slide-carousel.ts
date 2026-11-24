import {
  clampSlideIndex,
  decideSwipeStep,
  decideWheelStep,
  isAtScrollEdge,
  type SlideStep,
} from "../lib/carousel-step";

// Carrossel vertical do template de 2026-11-24: cada seção ocupa a tela inteira.
const TRANSITION_LOCK_MS = 820;
const WHEEL_RESET_MS = 160;
const TYPING_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

interface CarouselParts {
  track: HTMLElement;
  slides: HTMLElement[];
  dots: HTMLElement[];
  pills: HTMLElement[];
  backHome: HTMLElement | null;
}

interface CarouselState {
  current: number;
  locked: boolean;
  wheelSum: number;
  wheelTimer: number;
  touchStartY: number;
}

function findCarouselParts(): CarouselParts | null {
  const track = document.querySelector<HTMLElement>("[data-carousel-track]");
  if (!track) return null;
  return {
    track,
    slides: [...track.querySelectorAll<HTMLElement>("[data-slide]")],
    dots: [...document.querySelectorAll<HTMLElement>("[data-nav-dot]")],
    pills: [...document.querySelectorAll<HTMLElement>("[data-nav-pill]")],
    backHome: document.querySelector<HTMLElement>("[data-back-home]"),
  };
}

function markCurrent(parts: CarouselParts, index: number): void {
  [...parts.dots, ...parts.pills].forEach((control) =>
    control.setAttribute("aria-current", String(Number(control.dataset.goSlide) === index)),
  );
  parts.slides.forEach((slide, slideIndex) => slide.toggleAttribute("inert", slideIndex !== index));
  parts.backHome?.toggleAttribute("data-visible", index > 0);
  parts.backHome?.setAttribute("tabindex", index > 0 ? "0" : "-1");
}

function goToSlide(parts: CarouselParts, state: CarouselState, index: number): void {
  state.current = clampSlideIndex(index, parts.slides.length);
  parts.track.style.transform = `translateY(-${state.current * 100}%)`;
  markCurrent(parts, state.current);
  history.replaceState(null, "", state.current === 0 ? location.pathname + location.search : `#${parts.slides[state.current].id}`);
  state.locked = true;
  window.setTimeout(() => ((state.locked = false), (state.wheelSum = 0)), TRANSITION_LOCK_MS);
}

/** Elemento rolável próprio (chat, campo de texto) que ainda tem para onde rolar. */
function ownScrollCanMove(target: EventTarget | null, direction: SlideStep): boolean {
  const scroller = (target as Element | null)?.closest?.<HTMLElement>("[data-own-scroll]");
  return scroller ? !isAtScrollEdge(scroller, direction) : false;
}

function gestureMayLeaveSlide(parts: CarouselParts, state: CarouselState, target: EventTarget | null, direction: SlideStep): boolean {
  if (direction === 0 || ownScrollCanMove(target, direction)) return false;
  return isAtScrollEdge(parts.slides[state.current], direction);
}

function onWheel(parts: CarouselParts, state: CarouselState, event: WheelEvent): void {
  const direction: SlideStep = event.deltaY > 0 ? 1 : event.deltaY < 0 ? -1 : 0;
  if (!gestureMayLeaveSlide(parts, state, event.target, direction)) return;
  event.preventDefault();
  if (state.locked) return;
  state.wheelSum += event.deltaY;
  window.clearTimeout(state.wheelTimer);
  state.wheelTimer = window.setTimeout(() => (state.wheelSum = 0), WHEEL_RESET_MS);
  const step = decideWheelStep(state.wheelSum);
  if (step !== 0) goToSlide(parts, state, state.current + step);
}

function onTouchEnd(parts: CarouselParts, state: CarouselState, event: TouchEvent): void {
  if (state.locked) return;
  const step = decideSwipeStep(state.touchStartY - event.changedTouches[0].clientY);
  if (gestureMayLeaveSlide(parts, state, event.target, step)) goToSlide(parts, state, state.current + step);
}

function keyToSlide(key: string, current: number, lastIndex: number): number | null {
  if (key === "ArrowDown" || key === "PageDown") return current + 1;
  if (key === "ArrowUp" || key === "PageUp") return current - 1;
  if (key === "Home") return 0;
  if (key === "End") return lastIndex;
  return null;
}

function onKeyDown(parts: CarouselParts, state: CarouselState, event: KeyboardEvent): void {
  const active = document.activeElement as HTMLElement | null;
  // Campos de texto e as abas do Laboratório usam as setas para si.
  if (active && (TYPING_TAGS.has(active.tagName) || active.getAttribute("role") === "tab")) return;
  const target = keyToSlide(event.key, state.current, parts.slides.length - 1);
  if (target === null) return;
  event.preventDefault();
  goToSlide(parts, state, target);
}

function bindSlideButtons(parts: CarouselParts, state: CarouselState): void {
  document.querySelectorAll<HTMLElement>("[data-go-slide]").forEach((button) =>
    button.addEventListener("click", () => goToSlide(parts, state, Number(button.dataset.goSlide))),
  );
}

function bindGestures(parts: CarouselParts, state: CarouselState): void {
  window.addEventListener("wheel", (event) => onWheel(parts, state, event), { passive: false });
  window.addEventListener("keydown", (event) => onKeyDown(parts, state, event));
  window.addEventListener("touchstart", (event) => (state.touchStartY = event.touches[0].clientY), { passive: true });
  window.addEventListener("touchend", (event) => onTouchEnd(parts, state, event), { passive: true });
}

function slideIndexFromHash(parts: CarouselParts): number {
  const index = parts.slides.findIndex((slide) => `#${slide.id}` === location.hash);
  return index < 0 ? 0 : index;
}

/**
 * Liga o carrossel: botões, roda do mouse, teclado, dedo e endereço com #seção.
 *
 * @example startSlideCarousel();
 */
export function startSlideCarousel(): void {
  const parts = findCarouselParts();
  if (!parts || parts.slides.length === 0) return;
  const state: CarouselState = { current: 0, locked: false, wheelSum: 0, wheelTimer: 0, touchStartY: 0 };
  bindSlideButtons(parts, state);
  bindGestures(parts, state);
  goToSlide(parts, state, slideIndexFromHash(parts));
}

startSlideCarousel();
