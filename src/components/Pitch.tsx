import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./ui/RevealText";
import { SectionHeading } from "./ui/SectionHeading";
import { MagneticButton } from "./ui/MagneticButton";
import { Parallax } from "./ui/Parallax";
import { AnimatedIcon } from "./ui/AnimatedIcon";
import { pitch, links } from "../data/site";

export function Pitch() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="pitch"
      className="relative overflow-hidden py-28 sm:py-36"
    >
      {/* Fundo cinematográfico com parallax */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Parallax speed={120} className="absolute inset-x-0 -top-24 h-[140%]">
          <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand-600/15 blur-[150px]" />
        </Parallax>
        <div className="absolute inset-0 bg-grid-glow opacity-50" />
      </div>

      <div className="container-wide relative">
        <SectionHeading
          eyebrow={pitch.eyebrow}
          title={pitch.title}
          description={pitch.subtitle}
        />

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
          {pitch.reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 0.1}>
              <div className="glass-card h-full rounded-2xl p-7 text-center transition-colors duration-300 hover:border-brand-500/40">
                <AnimatedIcon
                  icon={reason.icon}
                  size={22}
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300"
                />
                <h3 className="mt-6 font-display text-lg font-semibold text-white">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-col items-center gap-4">
            <MagneticButton
              href={links.whatsapp}
              external
              className="btn-primary px-9 py-4 text-base"
            >
              {pitch.ctaLabel}
              <ArrowRight size={18} />
            </MagneticButton>
            <p className="text-xs tracking-wide text-slate-400">
              Resposta em até 24h · Sem compromisso
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
