import { Mail, MapPin, Phone } from "lucide-react";
import { AnimatedIcon } from "./ui/AnimatedIcon";
import { company, footerServices, links, navItems } from "../data/site";

export function Footer() {
  return (
    <footer
      id="contato"
      className="relative overflow-hidden border-t border-white/10 bg-ink-950"
    >
      <div className="container-wide py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 font-display font-black text-white">
                A
              </span>
              <span className="font-display text-lg font-bold text-white">
                AxiosTech <span className="text-brand-400">Systems</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Desenvolvemos soluções digitais sob demanda, do site ao sistema de
              gestão, para o dia a dia do seu negócio.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Navegação
            </h4>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-brand-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Serviços
            </h4>
            <ul className="mt-5 space-y-3">
              {footerServices.map((service) => (
                <li key={service.label}>
                  <a
                    href="#servicos"
                    className="text-sm text-slate-400 transition-colors hover:text-brand-300"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Contato
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={links.phone}
                  className="flex items-center gap-2.5 transition-colors hover:text-brand-300"
                >
                  <AnimatedIcon
                    icon={Phone}
                    size={16}
                    className="text-brand-400"
                  />
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={links.email}
                  className="flex items-center gap-2.5 transition-colors hover:text-brand-300"
                >
                  <AnimatedIcon
                    icon={Mail}
                    size={16}
                    className="text-brand-400"
                  />
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <AnimatedIcon
                  icon={MapPin}
                  size={16}
                  className="text-brand-400"
                />
                {company.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-center text-sm text-slate-500 sm:text-left">
            © {company.year} {company.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>

      {/* Wordmark cinematografico — escala para caber inteiro na viewport */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden px-3 sm:px-5"
      >
        <div className="bg-gradient-to-b from-white/[0.05] to-transparent bg-clip-text text-center font-display text-[clamp(2.5rem,12.5vw,10rem)] font-bold leading-none tracking-[-0.04em] text-transparent whitespace-nowrap">
          AxiosTech
        </div>
      </div>
    </footer>
  );
}
