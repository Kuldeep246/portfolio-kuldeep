import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { usePage } from '../../hooks/usePage';
import { frameTask } from '../../lib/frame';
import { reducedMotion } from '../../lib/motion';
import { FACETS, toPoints, type Point } from './facets';

const clamp = (n: number) => Math.max(-1, Math.min(1, n));

interface CraneRefs {
  hero: RefObject<HTMLElement | null>;
  tilt: RefObject<HTMLElement | null>;
  facets: RefObject<SVGGElement | null>;
}

/**
 * The crane always breathes gently and follows the pointer. A click flaps the wings hard.
 * The loop only runs while the first screen is visible. Returns the function that makes it flap.
 */
export function useCrane({ hero, tilt, facets }: CraneRefs) {
  const page = usePage();
  const burst = useRef(0);

  useEffect(() => {
    const root = page.current;
    const heroEl = hero.current;
    const tiltEl = tilt.current;
    const polygons = Array.from(facets.current?.children ?? []);
    if (!root || !heroEl || !tiltEl) return;

    // Where the pointer is, and the eased position that follows it. Both go from -1 to 1.
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let phase = 0;
    let visible = false;

    const { wake, stop } = frameTask((now) => {
      if (!visible || reducedMotion.matches) return;
      x += (targetX - x) * 0.07;
      y += (targetY - y) * 0.07;
      burst.current *= 0.982;
      phase += 0.028 + burst.current * 0.2;
      const flap = Math.sin(phase) * (0.16 + burst.current * 0.95);
      const nod = x * 16;
      const dip = y * 14;

      const move = ([px, py]: Point): Point => {
        if (py < 0) return [px + flap * 46 + x * 14, py + 34 + flap * 96]; // near wing tip
        if (px === 742) return [px - flap * 40 + x * 10, py + 30 + flap * 92]; // far wing tip
        if (px === 872) return [px, py - flap * 22 + dip * 0.4]; // tail
        if (px < 200 && py < 300) return [px + nod, py + dip + flap * 9]; // head
        return [px, py];
      };
      FACETS.forEach((facet, i) => polygons[i]?.setAttribute('points', toPoints(facet.points.map(move))));

      const shiftX = (x * 22).toFixed(1);
      const shiftY = (y * 12 + Math.sin((now / 1000) * 0.9) * 9 - burst.current * 34).toFixed(1);
      tiltEl.style.transform = `translate(${shiftX}px,${shiftY}px) rotate(${(x * 2.4).toFixed(2)}deg)`;
      wake();
    });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = heroEl.getBoundingClientRect();
      targetX = clamp(((e.clientX - r.left) / r.width) * 2 - 1);
      targetY = clamp(((e.clientY - r.top) / r.height) * 2 - 1);
    };

    // Reduced motion can be switched on while the page is open: put the crane back at rest.
    const onMotionChange = () => {
      if (reducedMotion.matches) {
        FACETS.forEach((facet, i) => polygons[i]?.setAttribute('points', toPoints(facet.points)));
        tiltEl.style.transform = '';
      }
      wake();
    };

    const observer = new IntersectionObserver((entries) => {
      visible = entries.at(-1)?.isIntersecting ?? false;
      if (visible) wake();
      else stop();
    });
    observer.observe(heroEl);
    root.addEventListener('pointermove', onPointerMove);
    reducedMotion.addEventListener('change', onMotionChange);
    return () => {
      stop();
      observer.disconnect();
      root.removeEventListener('pointermove', onPointerMove);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, [page, hero, tilt, facets]);

  return useCallback(() => {
    burst.current = 1;
  }, []);
}
