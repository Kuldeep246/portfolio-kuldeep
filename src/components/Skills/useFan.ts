import { useCallback, type RefObject } from 'react';
import { useOnView } from '../../hooks/useOnView';
import { clamp01 } from '../../lib/ease';
import { reducedMotion } from '../../lib/motion';

/** The leaflet starts 3.4 times steeper and opens to its resting fold as it scrolls in. */
export function useFan(leaflet: RefObject<HTMLElement | null>) {
  useOnView(
    useCallback(() => {
      const el = leaflet.current;
      if (!el) return;
      const { top } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const open = reducedMotion.matches ? 1 : clamp01((vh * 1.05 - top) / (vh * 0.6));
      el.style.setProperty('--k', (1 + (1 - open) * 2.4).toFixed(2));
    }, [leaflet]),
  );
}
