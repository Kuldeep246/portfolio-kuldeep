import { useEffect } from 'react';
import { frameTask } from '../lib/frame';
import { reducedMotion } from '../lib/motion';

/** Runs `update` once now, and once per frame while the page is scrolled or resized. `update` must be stable. */
export function useOnView(update: () => void) {
  useEffect(() => {
    const { wake, stop } = frameTask(update);
    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    reducedMotion.addEventListener('change', wake);
    return () => {
      stop();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      reducedMotion.removeEventListener('change', wake);
    };
  }, [update]);
}
