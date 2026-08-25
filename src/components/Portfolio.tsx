import { useRef, type MouseEvent } from "react";
import { SectionHeading } from "./ui/SectionHeading";
import { gsap } from "../lib/gsap";
import { animate, stagger } from "../lib/anime";
import { prefersReducedMotion } from "../lib/iconAnim";
import { useStickyHorizontalTravel } from "../hooks/useStickyHorizontalTravel";
import { projects } from "../data/site";

function handleProjectEnter(event: MouseEvent<HTMLElement>) {
  if (prefersReducedMotion()) return;
  const card = event.currentTarget;
  const img = card.querySelector<HTMLElement>(".project-media img");
  const meta = card.querySelectorAll<HTMLElement>(".project-meta-reveal");

  if (img) {
    animate(img, {
      scale: 1.14,
      duration: 700,
      ease: "outCubic",
    });
  }
  if (meta.length) {
    animate(meta, {
      opacity: [0, 1],
      y: [12, 0],
      delay: stagger(50),
      duration: 420,
      ease: "outQuad",
    });
  }
}

function handleProjectLeave(event: MouseEvent<HTMLElement>) {
  if (prefersReducedMotion()) return;
  const card = event.currentTarget;
  const img = card.querySelector<HTMLElement>(".project-media img");
  const meta = card.querySelectorAll<HTMLElement>(".project-meta-reveal");

  if (img) {
    animate(img, {
      scale: 1.08,
      duration: 550,
      ease: "outCubic",
    });
  }
  if (meta.length) {
    animate(meta, {
      opacity: 0,
      y: 8,
      duration: 280,
      ease: "inQuad",
    });
  }
}

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useStickyHorizontalTravel({
    scope: sectionRef,
    runwayRef,
    trackRef,
    mobilePanelSelector: ".project-panel",
    onDesktopReady(travel) {
      const medias = gsap.utils.toArray<HTMLElement>(".project-media");
      const tweens = medias.map((media) => {
        const img = media.querySelector("img");
        if (!img) return null;
        return gsap.fromTo(
          img,
          { scale: 1.08, yPercent: -3 },
          {
            scale: 1.08,
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: media,
              containerAnimation: travel,
              start: "left 100%",
              end: "left 0%",
              scrub: 1.2,
            },
          }
        );
      });

      return () => {
        tweens.forEach((t) => t?.scrollTrigger?.kill());
        tweens.forEach((t) => t?.kill());
      };
    },
  });

  return (
    <section ref={sectionRef} id="trabalhos" className="relative">
      <div className="container-wide py-24 sm:py-28 lg:pb-10 lg:pt-28">
        <SectionHeading
          eyebrow="Últimos trabalhos"
          title="Projetos que geram resultado"
          description="Uma amostra do que construímos: da presença digital ao sistema completo, sempre com foco em performance e conversão."
        />
      </div>

      <div ref={runwayRef} className="relative max-lg:h-auto">
        <div className="flex items-center overflow-x-hidden py-6 lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)] lg:py-0">
          <div className="container-wide w-full">
            <div
              ref={trackRef}
              className="grid gap-6 sm:grid-cols-1 lg:flex lg:flex-nowrap lg:gap-7 will-change-transform"
            >
              {projects.map((project) => (
                <article
                  key={project.title}
                  onMouseEnter={handleProjectEnter}
                  onMouseLeave={handleProjectLeave}
                  className="project-panel group relative flex flex-col overflow-hidden rounded-2xl bg-ink-900/80 ring-1 ring-white/10 transition-[box-shadow,ring-color] duration-500 hover:ring-brand-400/45 hover:shadow-[0_24px_60px_-28px_rgba(47,128,255,0.45)] lg:block lg:h-[min(calc(100svh-8rem),620px)] lg:w-[min(780px,82vw)] lg:flex-shrink-0 lg:bg-transparent"
                >
                  {/* Mobile/tablet: imagem no topo · Desktop: full-bleed */}
                  <div className="project-media relative aspect-[16/10] shrink-0 overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
                    <img
                      src={project.image}
                      alt={`Prévia do projeto ${project.title} — ${project.segment}`}
                      loading="lazy"
                      className="h-full w-full scale-110 object-cover object-center will-change-transform"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent lg:from-ink-950/92 lg:via-ink-950/35 lg:to-transparent lg:to-55%"
                      aria-hidden
                    />
                  </div>

                  {/* Mobile/tablet: texto abaixo da imagem · Desktop: overlay cinematic */}
                  <div className="relative z-10 flex flex-col gap-3 p-5 sm:p-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:gap-3 lg:p-8">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-300">
                      {project.segment}
                    </span>
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[2rem]">
                        {project.title}
                      </h3>
                      <span className="inline-flex items-center rounded-md border border-brand-400/35 bg-brand-500/20 px-3 py-1 text-xs font-semibold text-brand-100 backdrop-blur-sm">
                        {project.result}
                      </span>
                    </div>

                    <p className="project-meta-reveal max-w-xl text-sm leading-relaxed text-slate-300 opacity-100 lg:opacity-0">
                      {project.description}
                    </p>
                    <ul className="project-meta-reveal flex flex-wrap gap-2 opacity-100 lg:opacity-0">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] text-slate-200 backdrop-blur-sm"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
