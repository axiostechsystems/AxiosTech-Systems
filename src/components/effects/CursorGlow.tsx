import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useIsTouch } from "../../hooks/useIsTouch";

/** Halo suave que segue o cursor, criando profundidade (desktop apenas). */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();

  useEffect(() => {
    if (isTouch) return;
    const el = ref.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
    };

    gsap.set(el, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[5] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
      style={{
        background:
          "radial-gradient(circle, rgba(47,128,255,0.10), transparent 60%)",
      }}
    />
  );
}
