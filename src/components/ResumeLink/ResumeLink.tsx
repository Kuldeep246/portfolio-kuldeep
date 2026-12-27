import { content } from '../../content';
import styles from './ResumeLink.module.css';

export function ResumeLink({ className = '' }: { className?: string | undefined }) {
  return (
    <a
      className={`${styles.link} ${className}`}
      href={content.profile.resume}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content.resumeLabel}
    </a>
  );
}
