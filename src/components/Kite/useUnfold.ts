import { useCallback, useRef, type RefObject } from 'react';
import { useOnView } from '../../hooks/useOnView';
import { clamp01, ease } from '../../lib/ease';
import { reducedMotion } from '../../lib/motion';
import { STAGES } from '../../lib/stages';
import type { FoldedPaperHandle } from '../FoldedPaper/FoldedPaper';

/** Unfolds the crane into a kite while it scrolls from the bottom edge of the window to the middle. */
export function useUnfold(box: RefObject<HTMLElement | null>, paper: RefObject<FoldedPaperHandle | null>) {
  const drawn = useRef(-1);

  useOnView(
    useCallback(() => {
      if (!box.current) return;
      const r = box.current.getBoundingClientRect();
      const middle = r.top + r.height / 2;
      const progress = reducedMotion.matches
        ? 1
        : ease(clamp01((window.innerHeight - middle) / (window.innerHeight * 0.5)));
      if (progress === drawn.current) return;
      drawn.current = progress;
      paper.current?.draw(STAGES.crane, STAGES.bird, progress);
    }, [box, paper]),
  );
}
