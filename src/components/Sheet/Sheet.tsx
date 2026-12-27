import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { content, type Project } from '../../content';
import { labels } from '../../labels';
import { frameTask } from '../../lib/frame';
import type { SheetSize } from './peel';
import styles from './Sheet.module.css';
import { SheetPaper } from './SheetPaper';
import { usePeel } from './usePeel';

interface Props {
  project: Project;
  size: SheetSize;
  /** Sheets lie slightly crooked. */
  rotate: string;
  main?: boolean;
}

export function Sheet({ project, size, rotate, main = false }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  // Undefined until the first turn, so the shadow does not animate on load.
  const [turned, setTurned] = useState<boolean>();
  const hadFocus = useRef(false);
  usePeel(box, size);

  const turn = () => {
    hadFocus.current = !!box.current?.contains(document.activeElement);
    setTurned(!turned);
  };

  // The side that was clicked gets hidden, so keep keyboard focus on the same corner of the other side.
  // That side only accepts focus once the browser has made it visible, which takes a frame or two.
  useEffect(() => {
    if (turned === undefined || !hadFocus.current) return;
    let tries = 10;
    const { wake, stop } = frameTask(() => {
      const button = turned ? backButton.current : frontButton.current;
      button?.focus({ preventScroll: true });
      if (document.activeElement !== button && --tries) wake();
    });
    wake();
    return stop;
  }, [turned]);

  const style = {
    '--w': `${size.width}px`,
    '--h': `${size.height}px`,
    '--corner-size': `${size.corner}px`,
    rotate,
  } as CSSProperties;

  return (
    <div ref={box} className={styles.sheet} data-main={main} data-turned={turned} style={style}>
      <div aria-hidden="true" className={styles.shade} />
      <div className={styles.card}>
        <div className={`${styles.side} ${styles.front}`}>
          <SheetPaper size={size} side="front" cornerText={main ? content.projects.turnOver : undefined} />
          <div className={styles.body}>
            <div className={styles.about}>
              <h3 className={styles.name}>{project.name}</h3>
              <p className={styles.text}>{project.text}</p>
              {project.links.length > 0 && (
                <div className={styles.links}>
                  {project.links.map((link) => (
                    <a key={link.href} className={styles.link} href={link.href} rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
              <p className={styles.stack}>{project.stack}</p>
            </div>
          </div>
          <button
            ref={frontButton}
            type="button"
            className={styles.corner}
            aria-label={labels.turnOver(project.name)}
            onClick={turn}
          />
        </div>
        <div className={`${styles.side} ${styles.back}`}>
          <SheetPaper size={size} side="back" cornerText={main ? content.projects.turnBack : undefined} />
          <div className={styles.body}>
            {main && project.backHeading && <h3 className={styles.backHeading}>{project.backHeading}</h3>}
            <div className={styles.strips}>
              <ol className={styles.list}>
                {project.back.map((item) => (
                  <li key={item.title} className={styles.strip}>
                    <strong className={styles.stripTitle}>{item.title}</strong>
                    <span className={styles.stripText}>{item.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <button
            ref={backButton}
            type="button"
            className={styles.corner}
            aria-label={labels.turnBack(project.name)}
            onClick={turn}
          />
        </div>
      </div>
    </div>
  );
}
