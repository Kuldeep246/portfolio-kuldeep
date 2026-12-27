import { useRef } from 'react';
import { content } from '../../content';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import styles from './Skills.module.css';
import { useFan } from './useFan';

export function Skills() {
  const leaflet = useRef<HTMLDivElement>(null);
  useFan(leaflet);

  return (
    <section id="skills" className={styles.skills}>
      <SectionHeading>{content.skills.heading}</SectionHeading>
      <div ref={leaflet} className={styles.leaflet}>
        {content.skills.groups.map((group) => (
          <div key={group.title} className={styles.panel}>
            <h3 className={styles.title}>{group.title}</h3>
            {group.items.map((item) => (
              <p key={item} className={styles.item}>
                {item}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
