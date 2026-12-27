import { Fragment, useRef, type ReactNode } from 'react';
import { usePhone } from '../../hooks/usePhone';
import { Crane } from '../Crane/Crane';
import { ResumeLink } from '../ResumeLink/ResumeLink';
import { ThemeButton } from '../ThemeButton/ThemeButton';
import styles from './Hero.module.css';

interface Props {
  /** The big title, one entry per line. */
  lines: readonly string[];
  /** On the phone, show the theme button and the resume link here. On the desktop they are in the nav. */
  tools?: boolean;
  /** The line under the title. */
  children: ReactNode;
}

export function Hero({ lines, tools = false, children }: Props) {
  const hero = useRef<HTMLElement>(null);
  const phone = usePhone();

  return (
    <header ref={hero} className={styles.hero}>
      {tools && phone && (
        <>
          <ThemeButton className={styles.theme} />
          <ResumeLink className={styles.resume} />
        </>
      )}
      <div className={styles.crane}>
        <Crane hero={hero} />
      </div>
      <div className={styles.text}>
        <h1 className={styles.name}>
          {lines.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>
        <p className={styles.role}>{children}</p>
      </div>
    </header>
  );
}
