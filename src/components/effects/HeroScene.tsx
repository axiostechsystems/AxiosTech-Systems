import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useIsTouch } from "../../hooks/useIsTouch";
import type { HeroSceneHandle } from "./heroSceneCore";

export interface HeroSceneRef {
  setIntro(value: number): void;
  setScroll(progress: number): void;
}

const MOBILE_NODES = 70;
const DESKTOP_NODES = 130;

/**
 * Cena WebGL do hero (Three.js) com lazy-init via import dinâmico.
 * Fallback: sem WebGL ou com prefers-reduced-motion, permanece apenas
 * o gradiente CSS renderizado atrás do canvas.
 */
export const HeroScene = forwardRef<HeroSceneRef, { className?: string }>(
  function HeroScene({ className }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const handleRef = useRef<HeroSceneHandle | null>(null);
    const pending = useRef({ intro: 0, scroll: 0 });
    const reducedMotion = useReducedMotion();
    const isTouch = useIsTouch();

    useImperativeHandle(ref, () => ({
      setIntro(value) {
        pending.current.intro = value;
        handleRef.current?.setIntro(value);
      },
      setScroll(progress) {
        pending.current.scroll = progress;
        handleRef.current?.setScroll(progress);
      },
    }));

    useEffect(() => {
      if (reducedMotion) return;
      const container = containerRef.current;
      if (!container) return;

      let cancelled = false;
      let observer: IntersectionObserver | null = null;

      import("./heroSceneCore").then(({ createHeroScene }) => {
        if (cancelled) return;
        const handle = createHeroScene(container, {
          particleCount: isTouch ? MOBILE_NODES : DESKTOP_NODES,
          interactive: !isTouch,
        });
        if (!handle) return;

        handleRef.current = handle;
        handle.setIntro(pending.current.intro);
        handle.setScroll(pending.current.scroll);

        observer = new IntersectionObserver(
          ([entry]) => handle.setRunning(entry.isIntersecting),
          { threshold: 0 }
        );
        observer.observe(container);
      });

      return () => {
        cancelled = true;
        observer?.disconnect();
        handleRef.current?.destroy();
        handleRef.current = null;
      };
    }, [reducedMotion, isTouch]);

    return (
      <div
        ref={containerRef}
        aria-hidden
        className={`absolute inset-0 overflow-hidden ${className ?? ""}`}
      >
        {/* Fundo cinematográfico: sempre presente, também serve de fallback */}
        <div className="absolute inset-0 bg-ink-950" />
        <div className="absolute inset-0 bg-aurora opacity-60 animate-aurora-shift" />
        <div className="absolute inset-0 bg-grid-glow" />
        <div
          className="absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-ink-950 to-transparent"
          aria-hidden
        />
      </div>
    );
  }
);
