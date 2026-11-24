// Abas do Laboratório (padrão WAI-ARIA de abas): clique ou setas trocam o projeto.
const NEXT_KEYS = new Set(["ArrowDown", "ArrowRight"]);
const PREVIOUS_KEYS = new Set(["ArrowUp", "ArrowLeft"]);

function selectLabTab(tabs: HTMLElement[], panels: HTMLElement[], selectedIndex: number): void {
  tabs.forEach((tab, index) => {
    const selected = index === selectedIndex;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[index].hidden = !selected;
  });
}

// No celular a lista fica acima do painel: depois do toque, rola o slide até ele.
// Rola o slide e não usa scrollIntoView, que também rolaria a página travada do carrossel.
function revealPanelOnNarrowScreens(panel: HTMLElement): void {
  if (window.matchMedia("(min-width: 64rem)").matches) return;
  const slide = panel.closest<HTMLElement>("[data-slide]");
  if (!slide) return;
  const HEADER_CLEARANCE_PX = 88;
  const offset = panel.getBoundingClientRect().top - slide.getBoundingClientRect().top - HEADER_CLEARANCE_PX;
  slide.scrollBy({ top: offset, behavior: "smooth" });
}

function keyToOffset(key: string): number {
  if (NEXT_KEYS.has(key)) return 1;
  if (PREVIOUS_KEYS.has(key)) return -1;
  return 0;
}

/**
 * Liga as abas do Laboratório.
 *
 * @example startLabTabs(document.querySelector("[data-lab]")!);
 */
export function startLabTabs(lab: HTMLElement): void {
  const tabs = [...lab.querySelectorAll<HTMLElement>("[data-lab-tab]")];
  const panels = [...lab.querySelectorAll<HTMLElement>("[data-lab-panel]")];
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      selectLabTab(tabs, panels, index);
      revealPanelOnNarrowScreens(panels[index]);
    });
    tab.addEventListener("keydown", (event) => {
      const offset = keyToOffset(event.key);
      if (offset === 0) return;
      event.preventDefault();
      const target = (index + offset + tabs.length) % tabs.length;
      selectLabTab(tabs, panels, target);
      tabs[target].focus();
    });
  });
}

const labRoot = document.querySelector<HTMLElement>("[data-lab]");
if (labRoot) startLabTabs(labRoot);
