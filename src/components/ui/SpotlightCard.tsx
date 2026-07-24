import {
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import { useIsTouch } from "../../hooks/useIsTouch";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Intensidade do tilt 3D em graus. */
  tilt?: number;
}

/** Card com brilho que segue o cursor e leve inclinacao 3D (desktop apenas). */
export function SpotlightCard({
  children,
  className = "",
  tilt = 6,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || isTouch) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--rx", `${(0.5 - py) * tilt}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * tilt}deg`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="perspective">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`spotlight-card group relative overflow-hidden transition-transform duration-300 ease-out ${className}`}
        style={{
          transform:
            "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateZ(0)",
          transformStyle: "preserve-3d",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(320px circle at var(--mx) var(--my), rgba(47,128,255,0.18), transparent 60%)",
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
