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

  // Observa as seções para saber qual link está ativo
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveHref(`#${visible.target.id}`);
        } else if (window.scrollY < window.innerHeight * 0.5) {
          setActiveHref(null);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.1, 0.5] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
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
          className="font-display text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90"
          aria-label={company.name}
        >
          AxiosTech <span className="text-brand-400">Systems</span>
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-white md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? (
            <AnimatedIcon key="close" icon={X} size={20} drawOnView={false} />
          ) : (
            <AnimatedIcon key="open" icon={Menu} size={20} drawOnView={false} />
          )}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-ink-950/95 backdrop-blur-xl md:hidden">
          <ul className="container-wide flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleAnchor(item.href)}
                  className="block rounded-md px-3 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2 px-1">
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-nav w-full"
              >
                Solicitar orçamento
                <ArrowUpRight size={15} strokeWidth={2.25} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
