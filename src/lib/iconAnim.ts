import { animate, svg } from "./anime";

/** Formas desenháveis dos ícones lucide (baseados em stroke). */
const SHAPE_SELECTOR =
  "svg path, svg line, svg circle, svg rect, svg polyline, svg polygon, svg ellipse";

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Prepara os traços para o reveal (invisível) sem animar.
 * Evita o flash do ícone já desenhado antes do IntersectionObserver.
 */
export function hideIconStrokes(root: Element): void {
  const shapes = root.querySelectorAll<SVGGeometryElement>(SHAPE_SELECTOR);
  if (!shapes.length) return;
  animate(svg.createDrawable(shapes), {
    draw: "0 0",
    duration: 0,
  });
}

/**
 * Reveal único: desenha o traço do ícone (entrada na viewport).
 * Não deve ser usado no hover — some e redesenha, fica estranho.
 */
export function revealIconStrokes(root: Element, duration = 800): void {
  if (prefersReducedMotion()) return;
  const shapes = root.querySelectorAll<SVGGeometryElement>(SHAPE_SELECTOR);
  if (!shapes.length) return;
  animate(svg.createDrawable(shapes), {
    draw: ["0 0", "0 1"],
    duration,
    ease: "outCubic",
  });
}

/** @deprecated Use revealIconStrokes — mantido só se algum import antigo restar. */
export const drawIconStrokes = revealIconStrokes;
