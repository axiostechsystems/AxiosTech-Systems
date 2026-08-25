import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { company, links, navItems } from "../data/site";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { AnimatedIcon } from "./ui/AnimatedIcon";
import { animate } from "../lib/anime";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: seção ativa = aquela que contém a linha de ativação no viewport
  useEffect(() => {
    let ticking = false;
    const activationRatio = 0.35;

    const updateActiveSection = () => {
      const line = window.innerHeight * activationRatio;
      let matched: string | null = null;

      for (const item of navItems) {
        const el = document.querySelector(item.href);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= line && bottom > line) {
          matched = item.href;
          break;
        }
      }

      if (!matched) {
        for (const item of navItems) {
          const el = document.querySelector(item.href);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= line) {
            matched = item.href;
          }
        }
      }

      if (window.scrollY < 80) {
        matched = null;
      }

      setActiveHref(matched);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateActiveSection);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Indicador deslizante sob o link ativo (Anime.js)
  useEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;

    const link = activeHref
      ? list.querySelector<HTMLAnchorElement>(`a[href="${activeHref}"]`)
      : null;

    if (!link) {
      animate(indicator, { opacity: 0, duration: 250, ease: "outQuad" });
      return;
    }

    const listRect = list.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    animate(indicator, {
      left: `${linkRect.left - listRect.left}px`,
      width: `${linkRect.width}px`,
      opacity: 1,
      duration: 450,
      ease: "outExpo",
    });
  }, [activeHref]);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("overflow-hidden");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleAnchor =
    (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      if (!href.startsWith("#")) return;
      event.preventDefault();
      setOpen(false);
      const target = href === "#top" ? 0 : href;
      scrollTo(target, -8);
    };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-ink-950/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container-wide flex h-16 items-center justify-between">
        <a
          href="#top"
          onClick={handleAnchor("#top")}
          className="inline-flex items-center transition-opacity hover:opacity-90"
          aria-label={company.name}
        >
          <img
            src="/logo-axiostech-systems.png"
            alt={company.name}
            className="h-6 w-auto sm:h-7"
            width={103}
            height={28}
          />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul ref={listRef} className="relative flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleAnchor(item.href)}
                  aria-current={activeHref === item.href ? "true" : undefined}
                  className={`group relative text-[13px] font-medium tracking-wide transition-colors hover:text-white ${
                    activeHref === item.href ? "text-white" : "text-slate-300"
                  }`}
                >
                  {item.label}
                  <span className="absolute -bottom-1.5 left-1/2 h-px w-0 -translate-x-1/2 bg-brand-400/50 transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
            <span
              ref={indicatorRef}
              aria-hidden
              className="absolute -bottom-1.5 h-px bg-brand-400 opacity-0 shadow-[0_0_12px_rgba(47,128,255,0.8)]"
              style={{ left: 0, width: 0 }}
            />
          </ul>

          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-nav"
          >
            Solicitar orçamento
            <ArrowUpRight size={15} strokeWidth={2.25} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/5 md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? (
            <AnimatedIcon key="close" icon={X} size={22} drawOnView={false} />
          ) : (
            <AnimatedIcon key="open" icon={Menu} size={22} drawOnView={false} />
          )}
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-[55] bg-ink-950/70 backdrop-blur-sm transition-opacity duration-500 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      <aside
        id="mobile-nav"
        aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-[60] flex w-[min(76vw,14.5rem)] flex-col border-l border-white/10 bg-gradient-to-b from-ink-900/98 to-ink-950/98 shadow-[-28px_0_90px_-24px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-end px-4 pb-1 pt-4">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            aria-label="Fechar menu"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col px-3 pb-6 pt-2">
          <ul className="space-y-0.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleAnchor(item.href)}
                  aria-current={activeHref === item.href ? "true" : undefined}
                  className={`block rounded-lg px-3 py-3 text-sm font-medium tracking-wide transition-all duration-300 ${
                    activeHref === item.href
                      ? "bg-brand-500/15 text-white ring-1 ring-brand-400/30"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto space-y-3 border-t border-white/10 pt-5">
            <p className="px-1 text-[11px] leading-relaxed text-slate-500">
              {company.tagline}
            </p>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-nav w-full px-4 py-2.5 text-xs"
            >
              Solicitar orçamento
              <ArrowUpRight size={15} strokeWidth={2.25} />
            </a>
          </div>
        </nav>
      </aside>
    </header>
  );
}
