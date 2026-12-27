import { useLayoutEffect, type RefObject } from 'react';

const WIDTH = 1440;
const HEIGHT = 900;

/** Scales the page, drawn at a fixed width, to the window. */
export function useFit(page: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const el = page.current;
    if (!el) return;
    const fit = () => {
      const width = document.documentElement.clientWidth;
      const zoom = Math.min(1.35, width / WIDTH, Math.max(1, window.innerHeight / HEIGHT));
      el.style.zoom = Math.abs(zoom - 1) < 0.004 ? '' : zoom.toFixed(4);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [page]);
}
