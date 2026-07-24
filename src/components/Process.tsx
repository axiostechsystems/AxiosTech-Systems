import { useRef } from "react";
import { SectionHeading } from "./ui/SectionHeading";
import { AnimatedIcon } from "./ui/AnimatedIcon";
import { gsap, useGSAP } from "../lib/gsap";
import { processSteps } from "../data/site";

export function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Linha que se "desenha" conforme o scroll
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top 70%",
            end: "bottom 80%",
            scrub: 1.2,
          },
        }
      );

      // Passos entram alternando o lado; ícones com pop suave
      const items = gsap.utils.toArray<HTMLElement>(".process-step");
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;

      items.forEach((item, i) => {
        const fromX = isDesktop ? (i % 2 === 1 ? 48 : -48) : 0;
        gsap.from(item, {
          opacity: 0,
          x: fromX,
          y: isDesktop ? 20 : 36,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 82%", once: true },
        });

        const icon = item.querySelector(".process-icon");
        if (icon) {
          gsap.from(icon, {
            scale: 0.6,
            rotation: -16,
            opacity: 0,
            duration: 0.85,
            delay: 0.2,
            ease: "back.out(1.4)",
            scrollTrigger: { trigger: item, start: "top 82%", once: true },
          });
        }
      });
    },
    { scope: trackRef }
  );

  return (
    <section id="processo" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-glow opacity-40"
        aria-hidden
      />
      <div className="container-wide relative">
        <SectionHeading
          eyebrow="Como trabalhamos"
          title="Processo simples e transparente"
          description="Do primeiro contato à publicação, você acompanha cada etapa com clareza."
        />

        <div ref={trackRef} className="relative mx-auto mt-20 max-w-3xl">
          {/* Trilho base + linha animada */}
          <div className="absolute bottom-0 left-[27px] top-0 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          <div
            ref={lineRef}
            className="absolute bottom-0 left-[27px] top-0 w-px origin-top bg-gradient-to-b from-brand-400 via-brand-500 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-0">
            {processSteps.map((step, i) => {
              const isRight = i % 2 === 1;
              return (
                <div
                  key={step.title}
                  className={`process-step relative flex items-start gap-6 md:min-h-[9rem] md:w-1/2 ${
                    isRight
                      ? "md:ml-auto md:flex-row md:pl-14"
                      : "md:flex-row-reverse md:pr-14 md:text-right"
                  }`}
                >
                  {/* No / icone */}
                  <AnimatedIcon
                    icon={step.icon}
                    size={22}
                    drawOnView={false}
                    className={`process-icon relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-ink-800 text-brand-300 shadow-glow md:absolute md:top-0 ${
                      isRight ? "md:-left-7" : "md:-right-7"
                    }`}
                  />

                  <div className="pt-1">
                    <span className="font-display text-sm font-bold text-brand-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400 md:inline-block">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
