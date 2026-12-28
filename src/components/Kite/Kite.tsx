import { useRef } from 'react';
import { labels } from '../../labels';
import { STAGES } from '../../lib/stages';
import { FoldedPaper, type FoldedPaperHandle } from '../FoldedPaper/FoldedPaper';
import styles from './Kite.module.css';
import { useUnfold } from './useUnfold';

export function Kite() {
  const box = useRef<HTMLDivElement>(null);
  const paper = useRef<FoldedPaperHandle>(null);
  useUnfold(box, paper);

  return (
    <div ref={box} className={styles.kite}>
      <FoldedPaper ref={paper} id="kite-shadow" stage={STAGES.bird} viewBox="-20 -20 640 640" label={labels.kite} />
    </div>
  );
}
