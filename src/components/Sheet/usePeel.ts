import { useEffect, type RefObject } from 'react';
import { usePage } from '../../hooks/usePage';
import { frameTask } from '../../lib/frame';
import { reducedMotion } from '../../lib/motion';
import { peelShapes, type SheetSize } from './peel';

/** The folded corner grows as the pointer gets close, on both sides of the sheet. */
export function usePeel(box: RefObject<HTMLElement | null>, size: SheetSize) {
  const page = usePage();

  useEffect(() => {
    const root = page.current;
    const sheet = box.current;
    if (!root || !sheet) return;
    const parts = Array.from(sheet.querySelectorAll<SVGElement>('[data-peel]'));
    const { width, corner } = size;
    let current = corner;
    let target = corner;

    const { wake, stop } = frameTask(() => {
      const left = target - current;
      if (Math.abs(left) <= 0.4) return;
      current += reducedMotion.matches ? left : left * 0.16;
      const shapes = peelShapes(size, current);
      for (const part of parts) {
        const name = part.dataset.peel as keyof typeof shapes;
        part.setAttribute(name === 'mark' ? 'transform' : 'points', shapes[name]);
      }
      wake();
    });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = sheet.getBoundingClientRect();
      const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      const scale = r.width / width || 1;
      const distance = Math.hypot(r.right - e.clientX, r.bottom - e.clientY) / scale;
      const extra = Math.max(0, 1 - distance / (width * 0.75)) * Math.min(70, width * 0.12) + 6;
      target = inside ? corner + extra : corner;
      wake();
    };

    root.addEventListener('pointermove', onPointerMove);
    return () => {
      stop();
      root.removeEventListener('pointermove', onPointerMove);
    };
  }, [page, box, size]);
}
