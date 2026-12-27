import { content } from '../../content';
import { ContactLinks } from '../ContactLinks/ContactLinks';
import { Letter } from '../Letter/Letter';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import styles from './Write.module.css';

export function Write() {
  const { write, profile } = content;

  return (
    <section id="write" className={styles.write}>
      <Letter />
      <div className={styles.column}>
        <SectionHeading>{write.heading}</SectionHeading>
        <p className={styles.text}>{write.text}</p>
        <ContactLinks />
        <a className={styles.resume} href={profile.resume} target="_blank" rel="noopener noreferrer">
          {write.resumeButton}
        </a>
      </div>
    </section>
  );
}
