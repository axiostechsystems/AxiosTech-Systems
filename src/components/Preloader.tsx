import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { animate, createTimeline, stagger, svg } from "../lib/anime";
import { markPreloaderDone } from "../lib/preloaderBus";

const WORD = "AxiosTech";

/**
 * Abertura cinematográfica: monograma desenhado (stroke SVG), wordmark com
 * stagger e contador de progresso, saindo com um wipe vertical GSAP que
 * libera a intro do hero.
 */
export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      markPreloaderDone();
      return;
    }

    const overlay = overlayRef.current;
    if (!overlay) return;

    document.documentElement.classList.add("overflow-hidden");
    const releaseScroll = () =>
      document.documentElement.classList.remove("overflow-hidden");

    const wipe = () => {
      markPreloaderDone();
      releaseScroll();
      gsap.to(overlay, {
        yPercent: -100,
        duration: 0.9,
        ease: "power4.inOut",
        onComplete: () => setVisible(false),
      });
      gsap.to(overlay.querySelector(".pl-content"), {
        yPercent: 40,
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
      });
    };

    const tl = createTimeline({ defaults: { ease: "outExpo" } });
    tl.add(svg.createDrawable(".pl-draw"), {
      draw: ["0 0", "0 1"],
      duration: 1100,
      ease: "inOutQuad",
    })
      .add(
        ".pl-letter",
        {
          opacity: [0, 1],
          translateY: ["0.7em", 0],
          duration: 650,
          delay: stagger(42),
        },
        "-=650"
      )
      .add(".pl-line", { scaleX: [0, 1], duration: 800 }, "-=500");

    const progress = { n: 0 };
    const counterAnim = animate(progress, {
      n: 100,
      duration: 1750,
      ease: "inOutQuad",
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = `${String(Math.round(progress.n)).padStart(3, "0")}%`;
        }
      },
      onComplete: wipe,
    });

    return () => {
      tl.cancel();
      counterAnim.cancel();
      releaseScroll();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950"
      role="status"
      aria-label="Carregando"
    >
      <div className="pl-content flex flex-col items-center gap-6 px-6">
        <svg
          viewBox="0 0 64 64"
          className="h-16 w-16 text-brand-400"
          fill="none"
          aria-hidden
        >
          <path
            className="pl-draw"
            d="M32 7 L57 57 H45.5 L32 29 L18.5 57 H7 Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {WORD.split("").map((letter, i) => (
            <span
              key={`${letter}-${i}`}
              className="pl-letter inline-block opacity-0"
            >
              {letter}
            </span>
          ))}
          <span className="pl-letter inline-block opacity-0 text-brand-400">
            &nbsp;Systems
          </span>
        </p>

        <div className="flex w-48 items-center gap-4 sm:w-64">
          <span className="pl-line h-px flex-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500/80 to-white/20" />
          <span
            ref={counterRef}
            className="font-display text-xs font-semibold tabular-nums tracking-[0.2em] text-slate-400"
          >
            000%
          </span>
        </div>
      </div>
    </div>
  );
}
