import { useEffect, useRef, type RefObject } from 'react';
import { ease } from '../../lib/ease';
import { frameTask, type FrameTask } from '../../lib/frame';
import { STAGES, type Stage } from '../../lib/stages';
import type { FoldedPaperHandle } from '../FoldedPaper/FoldedPaper';

const FOLDS: readonly Stage[] = [STAGES.flat, STAGES.tri, STAGES.square, STAGES.bird, STAGES.crane];
const FOLD_SECONDS = 0.55;
const TAKE_OFF = 2.4;
const DONE = 3.7;

/** In dark mode the letter starts as dark paper and turns white with the first fold. */
const FLAT_DARK: Stage = STAGES.flat.map(([points, rgb]) => [points, rgb[1] > 200 ? [45, 45, 43] : rgb]);

/** Folds the letter flat, triangle, square, kite, crane, then flies it off to the top right. */
export function useFlight(
  box: RefObject<HTMLElement | null>,
  paper: RefObject<FoldedPaperHandle | null>,
  onDone: () => void,
) {
  const task = useRef<FrameTask>(null);
  useEffect(() => () => task.current?.stop(), []);

  return () => {
    const start = performance.now();
    task.current = frameTask((now) => {
      const el = box.current;
      if (!el) return;
      const t = Math.max(0, now - start) / 1000;
      if (t > DONE) {
        el.style.transform = 'none';
        paper.current?.draw(STAGES.flat, STAGES.flat, 1);
        onDone();
        return;
      }

      const fold = Math.min(3, Math.floor(t / FOLD_SECONDS));
      const dark = document.documentElement.dataset.theme === 'dark';
      const from = fold === 0 && dark ? FLAT_DARK : FOLDS[fold]!;
      paper.current?.draw(from, FOLDS[fold + 1]!, ease(Math.min(1, t / FOLD_SECONDS - fold)));

      const u = Math.max(0, t - TAKE_OFF);
      const x = u * u * 420;
      const y = -u * u * 760 + Math.sin(t * 9) * u * 14;
      const scale = 1 - Math.min(1, t / 2.2) * 0.35;
      el.style.transform = `translate(${x}px,${y}px) scale(${scale}) rotate(${u * 9}deg)`;
      task.current?.wake();
    });
    task.current.wake();
  };
}
