import { useRef } from 'react';
import { content } from '../../content';
import { usePhone } from '../../hooks/usePhone';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import styles from './Skills.module.css';
import { useFan } from './useFan';

export function Skills() {
  const leaflet = useRef<HTMLDivElement>(null);
  const phone = usePhone();
  useFan(leaflet);

  return (
    <section id="skills" className={styles.skills}>
      <SectionHeading>{content.skills.heading}</SectionHeading>
      <div ref={leaflet} className={styles.leaflet}>
        {content.skills.groups.map((group) => (
          <div key={group.title} className={styles.panel}>
            <h3 className={styles.title}>{group.title}</h3>
            {(phone ? [group.items.join(', ')] : group.items).map((line) => (
              <p key={line} className={styles.item}>
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
