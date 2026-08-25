import { useEffect, type RefObject } from "react";

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function animateScrollLeft(
  el: HTMLElement,
  target: number,
  duration: number
) {
  const start = el.scrollLeft;
  const change = target - start;
  if (Math.abs(change) < 1) return;

  const startTime = performance.now();
  let raf = 0;

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    el.scrollLeft = start + change * easeOutCubic(progress);
    if (progress < 1) {
      raf = requestAnimationFrame(step);
    }
  };

  raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
}

const AXIS_THRESHOLD = 10;

/**
 * Scroll horizontal suave no mobile com detecção de eixo:
 * gesto vertical rola a página; gesto horizontal rola os cards.
 */
export function useSmoothHorizontalScroll(
  containerRef: RefObject<HTMLElement | null>,
  itemSelector: string
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mobileMq = window.matchMedia("(max-width: 1023px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!mobileMq.matches || reducedMotion.matches) return;

    let scrollTimer = 0;
    let cancelAnim: (() => void) | undefined;
    let isTouching = false;
    let axis: "x" | "y" | null = null;
    let startX = 0;
    let startY = 0;

    const getNearestScrollLeft = () => {
      const items = Array.from(el.querySelectorAll<HTMLElement>(itemSelector));
      if (!items.length) return el.scrollLeft;

      const maxScroll = el.scrollWidth - el.clientWidth;
      let bestTarget = el.scrollLeft;
      let bestDist = Infinity;

      for (const item of items) {
        const target =
          item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2;
        const clamped = Math.max(0, Math.min(target, maxScroll));
        const dist = Math.abs(clamped - el.scrollLeft);
        if (dist < bestDist) {
          bestDist = dist;
          bestTarget = clamped;
        }
      }

      return bestTarget;
    };

    const snapSmooth = () => {
      cancelAnim?.();
      const target = getNearestScrollLeft();
      if (Math.abs(target - el.scrollLeft) < 2) return;
      cancelAnim = animateScrollLeft(el, target, 520);
    };

    const clearLenisLock = () => {
      el.removeAttribute("data-lenis-prevent");
    };

    const onTouchStart = (event: TouchEvent) => {
      isTouching = true;
      axis = null;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
      window.clearTimeout(scrollTimer);
      cancelAnim?.();
      clearLenisLock();
    };

    const onTouchMove = (event: TouchEvent) => {
      if (axis !== null) return;

      const dx = Math.abs(event.touches[0].clientX - startX);
      const dy = Math.abs(event.touches[0].clientY - startY);
      if (dx < AXIS_THRESHOLD && dy < AXIS_THRESHOLD) return;

      axis = dx > dy ? "x" : "y";

      if (axis === "x") {
        el.setAttribute("data-lenis-prevent", "");
      } else {
        clearLenisLock();
      }
    };

    const onTouchEnd = () => {
      isTouching = false;
      clearLenisLock();

      if (axis === "x") {
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(snapSmooth, 90);
      }

      axis = null;
    };

    const onScroll = () => {
      if (isTouching) return;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(snapSmooth, 140);
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(scrollTimer);
      cancelAnim?.();
      clearLenisLock();
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("scroll", onScroll);
    };
  }, [containerRef, itemSelector]);
}
