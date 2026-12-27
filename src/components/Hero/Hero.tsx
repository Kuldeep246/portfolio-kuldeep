import { useRef } from 'react';
import { content } from '../../content';
import { Crane } from '../Crane/Crane';
import styles from './Hero.module.css';

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const { firstName, lastName, role } = content.profile;

  return (
    <header ref={hero} className={styles.hero}>
      <div className={styles.crane}>
        <Crane hero={hero} />
      </div>
      <div className={styles.text}>
        <h1 className={styles.name}>
          {firstName}
          <br />
          {lastName}
        </h1>
        <p className={styles.role}>{role}</p>
      </div>
    </header>
  );
}
