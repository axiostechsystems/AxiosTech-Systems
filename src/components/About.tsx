import { Reveal } from "./ui/RevealText";
import { SectionHeading } from "./ui/SectionHeading";
import { Counter } from "./ui/Counter";
import { AnimatedIcon } from "./ui/AnimatedIcon";
import { about, stats } from "../data/site";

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

        <Reveal delay={0.1}>
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-ink-900/40 px-6 py-9 text-center"
              >
                <Counter
                  value={stat.value}
                  className="font-display text-3xl font-bold text-white sm:text-4xl"
                />
                <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
