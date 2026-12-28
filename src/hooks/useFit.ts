import { useLayoutEffect, type RefObject } from 'react';

/** Scales the page, drawn at a fixed width, to the window. */
export function useFit(page: RefObject<HTMLDivElement | null>, phone: boolean) {
  useLayoutEffect(() => {
    const el = page.current;
    if (!el) return;
    const fit = () => {
      const width = document.documentElement.clientWidth;
      const zoom = phone
        ? Math.min(1.3, width / 390)
        : Math.min(1.35, width / 1440, Math.max(1, window.innerHeight / 900));
      el.style.zoom = Math.abs(zoom - 1) < 0.004 ? '' : zoom.toFixed(4);
      el.style.setProperty('--zoom', el.style.zoom || '1');
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [page, phone]);
}
