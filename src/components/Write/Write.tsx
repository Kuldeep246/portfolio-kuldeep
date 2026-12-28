import { content } from '../../content';
import { usePhone } from '../../hooks/usePhone';
import { ContactLinks } from '../ContactLinks/ContactLinks';
import { Letter } from '../Letter/Letter';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import styles from './Write.module.css';

export function Write() {
  const { write, profile } = content;
  const heading = <SectionHeading key="heading">{write.heading}</SectionHeading>;
  // The key keeps a half-written letter when the window is resized or the device is rotated.
  const letter = <Letter key="letter" />;
  const contact = (
    <>
      <ContactLinks />
      <a className={styles.resume} href={profile.resume} target="_blank" rel="noopener noreferrer">
        {write.resumeButton}
      </a>
    </>
  );

  return (
    <section id="write" className={styles.write}>
      {usePhone()
        ? [heading, letter, <div key="contact" className={styles.column}>{contact}</div>]
        : [
            letter,
            <div key="contact" className={styles.column}>
              {heading}
              <p className={styles.text}>{write.text}</p>
              {contact}
            </div>,
          ]}
    </section>
  );
}
