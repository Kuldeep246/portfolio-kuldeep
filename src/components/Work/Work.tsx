import { content } from '../../content';
import { DashedLine } from '../DashedLine/DashedLine';
import { Kite } from '../Kite/Kite';
import styles from './Work.module.css';

export function Work() {
  const { work, education, profile } = content;

  return (
    <section id="work" className={styles.work}>
      <Kite />
      <div className={styles.column}>
        <p className={styles.intro}>{profile.intro}</p>
        <DashedLine />
        <div className={styles.job}>
          <div className={styles.row}>
            <h2 className={styles.title}>{work.company}</h2>
            <p className={styles.date}>{work.dates}</p>
          </div>
          <p className={styles.detail}>{work.title}</p>
          <p className={styles.summary}>{work.summary}</p>
          <div className={styles.points}>
            {work.points.map((point) => (
              <div key={point.title}>
                <h3 className={styles.pointTitle}>{point.title}</h3>
                <p className={styles.pointText}>{point.text}</p>
              </div>
            ))}
          </div>
        </div>
        <DashedLine />
        <div>
          <div className={styles.row}>
            <h2 className={styles.title}>{education.short}</h2>
            <p className={styles.date}>{education.date}</p>
          </div>
          <p className={`${styles.detail} ${styles.degree}`}>
            {education.degree}, {education.institute}
          </p>
        </div>
      </div>
    </section>
  );
}
