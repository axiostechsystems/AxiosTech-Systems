import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

interface RevealTextProps {
  children: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  splitBy?: "word" | "line";
  start?: string;
}

/**
 * Revela um texto com mascara (overflow hidden + subida das palavras),
 * disparado quando entra na viewport via ScrollTrigger.
 */
export function RevealText({
  children,
  as: Tag = "span",
  className,
  delay = 0,
  splitBy = "word",
  start = "top 85%",
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  const tokens =
    splitBy === "word" ? children.split(" ") : children.split(/(?<=\n)/);

  useGSAP(
    () => {
      const words = ref.current?.querySelectorAll<HTMLElement>(".rt-word");
      if (!words || words.length === 0) return;

      gsap.set(words, { yPercent: 110, opacity: 0 });
      gsap.to(words, {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.05,
        delay,
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className}>
      {tokens.map((token, i) => (
        <span
          key={`${token}-${i}`}
          className="inline-flex overflow-hidden pb-[0.06em] align-bottom"
        >
          <span className="rt-word inline-block will-change-transform">
            {token}
          </span>
          {splitBy === "word" && i < tokens.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  y?: number;
  start?: string;
}

/** Revela um bloco (fade + subida) ao entrar na viewport. */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  y = 28,
  start = "top 85%",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(ref.current, {
        y,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay,
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
