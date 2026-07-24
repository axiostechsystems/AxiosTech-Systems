import { type RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

const NAV_OFFSET = 64;

interface StickyHorizontalTravelOptions {
  scope: RefObject<HTMLElement | null>;
  runwayRef: RefObject<HTMLElement | null>;
  trackRef: RefObject<HTMLElement | null>;
  /** Seletor dos painéis para stagger no mobile. */
  mobilePanelSelector?: string;
  /**
   * Callback no desktop após criar o tween de travel
   * (ex.: parallax interno com containerAnimation).
   */
  onDesktopReady?: (travel: gsap.core.Tween) => void | (() => void);
}

/**
 * Travelling horizontal estável com Lenis: runway + sticky CSS,
 * GSAP só anima translateX (sem pin).
 */
export function useStickyHorizontalTravel({
  scope,
  runwayRef,
  trackRef,
  mobilePanelSelector,
  onDesktopReady,
}: StickyHorizontalTravelOptions) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const runway = runwayRef.current;
          const track = trackRef.current;
          if (!runway || !track) return;

          const distance = () =>
            Math.max(0, track.scrollWidth - track.clientWidth);

          const setRunwayHeight = () => {
            const h = distance() + window.innerHeight;
            runway.style.height = `${Math.max(h, window.innerHeight)}px`;
          };

          setRunwayHeight();

          const travel = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: runway,
              start: `top top+=${NAV_OFFSET}`,
              end: "bottom bottom",
              scrub: 1.2,
              invalidateOnRefresh: true,
              onRefresh: setRunwayHeight,
            },
          });

          const extraCleanup = onDesktopReady?.(travel);

          const onResize = () => {
            setRunwayHeight();
            ScrollTrigger.refresh();
          };
          window.addEventListener("resize", onResize);

          const refresh = () => {
            setRunwayHeight();
            ScrollTrigger.refresh();
          };
          requestAnimationFrame(refresh);
          void document.fonts.ready.then(refresh);

          // Imagens no track podem alterar scrollWidth após o load
          const images = track.querySelectorAll("img");
          const onImgLoad = () => refresh();
          images.forEach((img) => {
            if (!img.complete) img.addEventListener("load", onImgLoad);
          });

          return () => {
            images.forEach((img) =>
              img.removeEventListener("load", onImgLoad)
            );
            window.removeEventListener("resize", onResize);
            if (typeof extraCleanup === "function") extraCleanup();
            travel.scrollTrigger?.kill();
            travel.kill();
            runway.style.height = "";
            gsap.set(track, { clearProps: "transform" });
          };
        }
      );

      if (mobilePanelSelector) {
        mm.add(
          "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
          () => {
            const panels =
              gsap.utils.toArray<HTMLElement>(mobilePanelSelector);
            panels.forEach((panel) => {
              gsap.from(panel, {
                y: 40,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: panel,
                  start: "top 85%",
                  once: true,
                },
              });
            });
          }
        );
      }
    },
    { scope, dependencies: [mobilePanelSelector] }
  );
}
