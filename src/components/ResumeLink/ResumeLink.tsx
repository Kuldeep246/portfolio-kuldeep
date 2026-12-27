import { content } from '../../content';
import styles from './ResumeLink.module.css';

export function ResumeLink() {
  return (
    <a className={styles.link} href={content.profile.resume} target="_blank" rel="noopener noreferrer">
      {content.resumeLabel}
    </a>
  );
}
