import { animate } from "./anime";

interface RippleEvent {
  currentTarget: HTMLElement;
  clientX: number;
  clientY: number;
}

/**
 * Cria um ripple no ponto do clique dentro do elemento alvo.
 * O alvo precisa ter position relative e overflow hidden (ex.: .btn-primary).
 */
export function spawnRipple(event: RippleEvent) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;

  const ripple = document.createElement("span");
  ripple.className = "cta-ripple";
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
  target.appendChild(ripple);

  animate(ripple, {
    scale: [0, 1],
    opacity: [0.35, 0],
    duration: 650,
    ease: "outExpo",
    onComplete: () => ripple.remove(),
  });
}
