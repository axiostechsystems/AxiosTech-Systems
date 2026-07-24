import { useEffect, useState } from "react";

const QUERY = "(hover: none), (pointer: coarse)";

export function useIsTouch(): boolean {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    setIsTouch(media.matches);

    const onChange = (event: MediaQueryListEvent) => setIsTouch(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return isTouch;
}
