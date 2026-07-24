import { useEffect, useRef } from "react";
import { animate } from "../../lib/anime";

interface CounterProps {
  value: string;
  className?: string;
}

/**
 * Anima a parte numerica de um valor (ex.: "24/7", "100%", "5x") com Anime.js
 * ao entrar na viewport, preservando prefixos/sufixos nao numericos.
 */
export function Counter({ value, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/(\d+)/);
    if (!el || !match) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = value;
      return;
    }

    const target = parseInt(match[1], 10);
    const proxy = { n: 0 };
    let animation: { cancel(): void } | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        animation = animate(proxy, {
          n: target,
          duration: 1600,
          ease: "outExpo",
          onUpdate: () => {
            el.textContent = value.replace(/\d+/, String(Math.round(proxy.n)));
          },
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [value]);

  const match = value.match(/(\d+)/);
  return (
    <span ref={ref} className={className}>
      {match ? value.replace(/\d+/, "0") : value}
    </span>
  );
}
