import { Reveal } from "./ui/RevealText";
import { SectionHeading } from "./ui/SectionHeading";
import { AnimatedIcon } from "./ui/AnimatedIcon";
import { about } from "../data/site";

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] rounded-full bg-brand-600/10 blur-[140px]"
        aria-hidden
      />

      <div className="container-wide relative">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          description={about.lead}
        />

        <Reveal delay={0.12}>
          <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-slate-400">
            {about.paragraph}
          </p>
        </Reveal>

        <ul className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-3">
          {about.values.map((value, i) => (
            <Reveal as="li" key={value.title} delay={i * 0.1}>
              <div className="glass-card flex h-full flex-col gap-4 rounded-2xl p-6 transition-colors duration-300 hover:border-brand-500/40">
                <AnimatedIcon
                  icon={value.icon}
                  size={20}
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300"
                />
                <div>
                  <h3 className="font-display text-base font-semibold text-white sm:text-lg">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {value.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
