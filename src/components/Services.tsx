import { useRef } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";
import { AnimatedIcon } from "./ui/AnimatedIcon";
import { useStickyHorizontalTravel } from "../hooks/useStickyHorizontalTravel";
import { useSmoothHorizontalScroll } from "../hooks/useSmoothHorizontalScroll";
import { services } from "../data/site";

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useStickyHorizontalTravel({
    scope: sectionRef,
    runwayRef,
    trackRef,
    mobilePanelSelector: ".service-panel",
  });

  useSmoothHorizontalScroll(scrollRef, ".service-panel");

  return (
    <section ref={sectionRef} id="servicos" className="relative">
      <div className="container-wide py-24 sm:py-28 lg:pb-10 lg:pt-28">
        <SectionHeading
          eyebrow="O que fazemos"
          title="Sites, sistemas e softwares sob medida"
          description="Sites, e-commerces, sistemas de agendamento e qualquer software sob medida. Cuidamos da parte técnica para você focar no que importa."
        />
      </div>

      <div ref={runwayRef} className="relative max-lg:h-auto">
        <div className="py-6 lg:sticky lg:top-16 lg:flex lg:h-[calc(100svh-4rem)] lg:items-center lg:overflow-x-hidden lg:py-0">
          <div
            ref={scrollRef}
            className="w-full max-lg:overflow-x-auto max-lg:overflow-y-visible max-lg:overscroll-x-contain max-lg:[-webkit-overflow-scrolling:touch] max-lg:[scrollbar-width:none] max-lg:[&::-webkit-scrollbar]:hidden lg:container-wide lg:overflow-visible"
          >
            <div
              ref={trackRef}
              className="flex w-max flex-nowrap gap-4 px-4 will-change-transform max-lg:pb-1 lg:w-full lg:gap-8 lg:px-0"
            >
              {services.map((service) => (
                <div
                  key={service.title}
                  className="service-panel w-[min(82vw,20.5rem)] flex-shrink-0 sm:w-[21rem] lg:w-[min(420px,38vw)] xl:w-[480px]"
                >
                  <SpotlightCard className="glass-card flex h-full flex-col rounded-3xl p-7 transition-colors duration-300 hover:border-brand-500/40 xl:p-8">
                    <div className="flex items-start justify-between">
                      <AnimatedIcon
                        icon={service.icon}
                        size={26}
                        className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white"
                      />
                      <ArrowUpRight
                        size={22}
                        className="text-white/20 transition-colors duration-300 group-hover:text-brand-300"
                      />
                    </div>
                    <h3 className="mt-8 font-display text-xl font-bold text-white sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 leading-relaxed text-slate-400">
                      {service.description}
                    </p>
                    <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-sm text-slate-300"
                        >
                          <Check size={16} className="text-brand-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
