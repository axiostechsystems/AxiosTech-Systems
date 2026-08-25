import { useRef } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { hero, links } from "../data/site";
import { onPreloaderDone } from "../lib/preloaderBus";
import { spawnRipple } from "../lib/ripple";
import { HeroScene, type HeroSceneRef } from "./effects/HeroScene";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLParagraphElement>(null);
  const indicatorRef = useRef<HTMLAnchorElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HeroSceneRef>(null);
  const introCompleteRef = useRef(false);

  useGSAP(
    () => {
      const words = gsap.utils.toArray<HTMLElement>(".hero-word");
      const secondary = [
        subtitleRef.current,
        ctasRef.current,
        trustRef.current,
        indicatorRef.current,
      ];
      const indicator = indicatorRef.current;

      const onScroll = () => {
        if (!indicator || !introCompleteRef.current) return;
        const hide = window.scrollY > 40;
        gsap.to(indicator, {
          autoAlpha: hide ? 0 : 1,
          duration: 0.35,
          overwrite: "auto",
          ease: "power2.out",
        });
      };

      window.addEventListener("scroll", onScroll, { passive: true });

      // Mergulho da câmera na cena 3D conforme o hero sai da tela
      const dive = { progress: 0 };
      gsap.to(dive, {
        progress: 1,
        ease: "none",
        onUpdate: () => sceneRef.current?.setScroll(dive.progress),
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      if (prefersReducedMotion()) {
        gsap.set(words, { yPercent: 0, opacity: 1 });
        gsap.set(titleRef.current, { opacity: 1, letterSpacing: "0em" });
        gsap.set(secondary, { opacity: 1, y: 0 });
        sceneRef.current?.setIntro(1);
        introCompleteRef.current = true;
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
      }

      gsap.set(words, { yPercent: 110, opacity: 0 });
      gsap.set(titleRef.current, { opacity: 0.12, letterSpacing: "0.42em" });
      gsap.set(secondary, { opacity: 0, y: 28 });
      if (indicator) gsap.set(indicator, { autoAlpha: 0 });

      const introProxy = { value: 0 };
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
        onComplete: () => {
          introCompleteRef.current = true;
          onScroll();
        },
      });

      // Partículas convergem do caos para a formação junto com o título
      tl.to(
        introProxy,
        {
          value: 1,
          duration: 2.2,
          ease: "power2.inOut",
          onUpdate: () => sceneRef.current?.setIntro(introProxy.value),
        },
        0
      )
        .to(
          titleRef.current,
          {
            opacity: 0.28,
            letterSpacing: "0.28em",
            duration: 0.75,
            ease: "power1.inOut",
          },
          0
        )
        .to(titleRef.current, {
          letterSpacing: "0em",
          opacity: 1,
          duration: 0.55,
          ease: "power2.out",
        })
        .to(
          words,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.5 }, "-=0.4")
        .to(ctasRef.current, { opacity: 1, y: 0, duration: 0.5 }, "-=0.35")
        .to(trustRef.current, { opacity: 1, y: 0, duration: 0.45 }, "-=0.25")
        .to(indicator, { autoAlpha: 1, y: 0, duration: 0.45 }, "-=0.3");

      const unsubscribe = onPreloaderDone(() => tl.play());

      gsap.to(contentRef.current, {
        yPercent: -12,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      return () => {
        window.removeEventListener("scroll", onScroll);
        unsubscribe();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <HeroScene ref={sceneRef} />

      <div
        ref={contentRef}
        className="relative z-10 flex w-full justify-center px-4 pb-20 pt-24 sm:container-wide sm:pb-28 sm:pt-32"
      >
        <div className="flex w-full flex-col items-center gap-8 text-center [text-shadow:0_2px_28px_rgba(0,0,0,0.55)] sm:max-w-2xl sm:gap-9 lg:max-w-4xl lg:gap-10">
          <h1
            ref={titleRef}
            className="text-display w-full text-[2.125rem] font-bold leading-[1.14] tracking-[-0.02em] text-white sm:text-[2.35rem] sm:leading-[1.12] sm:tracking-tight md:text-5xl lg:text-[clamp(2.75rem,4vw,4.25rem)] lg:leading-[1.05] lg:tracking-normal"
          >
            {hero.lines.map((line, index) => (
              <span
                key={line}
                className={`block overflow-hidden py-[0.04em] sm:py-[0.06em] lg:py-[0.08em] ${
                  index === 1 ? "lg:whitespace-nowrap" : ""
                }`}
              >
                <span className="lg:hidden">
                  {hero.mobileLines[index].split(" ").map((word) => (
                    <span
                      key={`m-${index}-${word}`}
                      className="hero-word mr-[0.14em] inline-block last:mr-0 sm:mr-[0.22em]"
                    >
                      {word}
                    </span>
                  ))}
                </span>
                <span className="hidden lg:inline">
                  {line.split(" ").map((word) => (
                    <span
                      key={`d-${line}-${word}`}
                      className="hero-word mr-[0.28em] inline-block last:mr-0"
                    >
                      {word}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </h1>

          <p
            ref={subtitleRef}
            className="w-full text-[1.0625rem] font-normal leading-[1.6] text-slate-300 sm:max-w-2xl sm:text-base sm:leading-relaxed sm:text-slate-200 lg:max-w-3xl lg:text-lg"
          >
            <span className="lg:hidden">
              {hero.mobileSubtitleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
            <span className="hidden lg:block">
              {hero.subtitleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </p>

          <div
            ref={ctasRef}
            className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full px-6 py-3 text-sm sm:w-auto sm:px-7 sm:py-3.5"
              onPointerDown={spawnRipple}
            >
              Solicitar orçamento
            </a>
            <a
              href="#servicos"
              className="btn-ghost group w-full px-6 py-3 text-sm sm:w-auto sm:px-7 sm:py-3.5"
            >
              Ver serviços
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <p
            ref={trustRef}
            className="text-xs tracking-[0.05em] text-slate-500 sm:text-slate-400 lg:text-[13px]"
          >
            {hero.trust}
          </p>
        </div>
      </div>

      <a
        ref={indicatorRef}
        href="#problema"
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center justify-center text-slate-300 transition-colors hover:text-white"
      >
        <ChevronDown size={22} className="animate-bounce opacity-80" />
      </a>
    </section>
  );
}
