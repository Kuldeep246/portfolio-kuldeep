import { content } from '../../content';
import { usePhone } from '../../hooks/usePhone';
import { DashedLine } from '../DashedLine/DashedLine';
import { Kite } from '../Kite/Kite';
import styles from './Work.module.css';

interface EntryProps {
  title: string;
  date: string;
  /** Under the title on the desktop, with the date added on the phone. */
  detail: string;
  /** Only shown on the desktop. */
  more?: string;
}

function EntryHeading({ title, date, detail, more }: EntryProps) {
  if (usePhone()) {
    return (
      <>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.date}>{`${detail}, ${date}`}</p>
      </>
    );
  }
  return (
    <>
      <div className={styles.row}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.date}>{date}</p>
      </div>
      <p className={styles.detail}>{more ? `${detail}, ${more}` : detail}</p>
    </>
  );
}

export function Work() {
  const { work, education, profile } = content;

  return (
    <section id="work" className={styles.work}>
      <Kite />
      <div className={styles.column}>
        <p className={styles.intro}>{profile.intro}</p>
        <DashedLine />
        <div className={styles.job}>
          <EntryHeading title={work.company} date={work.dates} detail={work.title} />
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
        <div className={styles.education}>
          <EntryHeading
            title={education.short}
            date={education.date}
            detail={education.degree}
            more={education.institute}
          />
        </div>
      </div>
    </section>
  );
}
