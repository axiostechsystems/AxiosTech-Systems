import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import { animate } from "../../lib/anime";
import {
  hideIconStrokes,
  prefersReducedMotion,
  revealIconStrokes,
} from "../../lib/iconAnim";

interface AnimatedIconProps {
  icon: LucideIcon;
  size?: number;
  strokeWidth?: number;
  className?: string;
  /** Desenha o traço ao entrar na viewport (uma vez). */
  drawOnView?: boolean;
  /** Micro-movimento no hover (escala), sem redesenhar o traço. */
  hoverMotion?: boolean;
}

/**
 * Ícone lucide com reveal na viewport + hover suave.
 * O redesenho do traço só acontece uma vez (entrada); no hover
 * o glifo escala/rotaciona e volta — sem sumir e redesenhar.
 */
export function AnimatedIcon({
  icon: Icon,
  size = 22,
  strokeWidth,
  className,
  drawOnView = true,
  hoverMotion = true,
}: AnimatedIconProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const glyphRef = useRef<HTMLSpanElement>(null);
  const revealed = useRef(false);

  useEffect(() => {
    if (!drawOnView || prefersReducedMotion()) return;
    const el = rootRef.current;
    if (!el) return;

    hideIconStrokes(el);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealed.current) {
          revealed.current = true;
          revealIconStrokes(el, 850);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [drawOnView]);

  const handleEnter = () => {
    if (!hoverMotion || prefersReducedMotion() || !glyphRef.current) return;
    animate(glyphRef.current, {
      scale: 1.12,
      rotate: 8,
      duration: 320,
      ease: "outBack(1.4)",
    });
  };

  const handleLeave = () => {
    if (!hoverMotion || prefersReducedMotion() || !glyphRef.current) return;
    animate(glyphRef.current, {
      scale: 1,
      rotate: 0,
      duration: 380,
      ease: "outExpo",
    });
  };

  return (
    <span
      ref={rootRef}
      className={className}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <span
        ref={glyphRef}
        className="inline-flex origin-center will-change-transform"
      >
        <Icon size={size} strokeWidth={strokeWidth} aria-hidden />
      </span>
    </span>
  );
}
