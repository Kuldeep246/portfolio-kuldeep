import { useState } from 'react';
import { content } from '../../content';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import styles from './Learning.module.css';

export function Learning() {
  const { heading, topics } = content.learning;
  const [open, setOpen] = useState(0);

  return (
    <section id="learning" className={styles.learning}>
      <SectionHeading>{heading}</SectionHeading>
      <ol className={styles.strip}>
        {topics.map((topic, i) => (
          <li key={topic.title} className={styles.topic} data-open={i === open}>
            <button type="button" className={styles.button} aria-expanded={i === open} onClick={() => setOpen(i)}>
              {/* The same title again, so it is hidden from screen readers */}
              <span aria-hidden="true" className={styles.spine}>
                {topic.title}
              </span>
              <span className={styles.title}>{topic.title}</span>
              <span className={styles.text}>{topic.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
