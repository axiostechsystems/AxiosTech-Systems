import { Reveal, RevealText } from "./RevealText";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Texto opcional abaixo do título (centralizado). */
  description?: string;
  className?: string;
}

/** Kicker editorial centralizado: linhas + rótulo. */
function Kicker({ label }: { label: string }) {
  return (
    <span className="flex items-center justify-center gap-3">
      <span className="h-px w-8 bg-gradient-to-l from-brand-400/70 to-transparent" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-300">
        {label}
      </span>
      <span className="h-px w-8 bg-gradient-to-r from-brand-400/70 to-transparent" />
    </span>
  );
}

/**
 * Cabeçalho de seção padronizado: kicker + título médio central
 * e descrição opcional empilhada. Mesmo ritmo em todas as seções.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`text-center ${className}`}>
      <Reveal y={16}>
        <Kicker label={eyebrow} />
      </Reveal>
      <RevealText
        as="h2"
        className="mx-auto mt-4 block max-w-3xl text-3xl leading-[1.15] tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
      >
        {title}
      </RevealText>
      {description && (
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
