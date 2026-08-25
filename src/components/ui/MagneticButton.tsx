import { useRef, type MouseEvent, type ReactNode } from "react";
import { gsap } from "../../lib/gsap";
import { useIsTouch } from "../../hooks/useIsTouch";

interface MagneticButtonProps {
  children: ReactNode;
  href: string;
  className?: string;
  external?: boolean;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  strength?: number;
}

/** Link/botao que e levemente atraido pelo cursor (efeito magnetico premium). */
export function MagneticButton({
  children,
  href,
  className,
  external,
  onClick,
  strength = 0.25,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const isTouch = useIsTouch();

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    gsap.to(ref.current, {
      x: x * strength,
      y: y * strength,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </a>
  );
}
