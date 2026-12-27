import { useTheme } from '../../hooks/useTheme';
import { labels } from '../../labels';
import styles from './ThemeButton.module.css';

export function ThemeButton({ className = '' }: { className?: string | undefined }) {
  const { dark, toggle } = useTheme();
  const label = dark ? labels.toLight : labels.toDark;

  return (
    <button
      type="button"
      className={`${styles.button} ${className}`}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <svg aria-hidden="true" className={styles.icon} width="26" height="26" viewBox="0 0 26 26">
        <circle cx="13" cy="13" r="10" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M13 3a10 10 0 0 1 0 20z" fill="currentColor" />
      </svg>
    </button>
  );
}
