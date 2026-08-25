import { Reveal } from "./ui/RevealText";
import { SectionHeading } from "./ui/SectionHeading";
import { faq, faqItems } from "../data/site";

export function Faq() {
  return (
    <section id="faq" className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-wide relative">
        <SectionHeading
          eyebrow={faq.eyebrow}
          title={faq.title}
          description={faq.lead}
        />

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-white/10">
          {faqItems.map((item, i) => (
            <Reveal key={item.question} delay={i * 0.05}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-base font-semibold text-white transition-colors hover:text-brand-300 sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden
                    className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-white/15 text-sm text-slate-400 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 pr-10 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {item.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
