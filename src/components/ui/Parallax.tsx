import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Deslocamento total em pixels ao longo do scroll. Negativo sobe. */
  speed?: number;
}

/** Move o conteudo em velocidade diferente do scroll (scrub) para dar profundidade. */
export function Parallax({
  children,
  className,
  as: Tag = "div",
  speed = 80,
}: ParallaxProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ref.current,
        { y: -speed / 2 },
        {
          y: speed / 2,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );
    },
    { scope: ref, dependencies: [speed] }
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
