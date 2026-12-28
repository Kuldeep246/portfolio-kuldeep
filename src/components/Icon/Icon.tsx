import type { IconName } from '../../content';
import styles from './Icon.module.css';

/** One icon per fold, from the crane back to the flat sheet. */
const PATHS: Record<IconName, string> = {
  crane: 'M20 26L15 3L28 24M20 26L6 13L2 18M28 24L43 13L27 30L23 36L18 30zM24 21L36 4L28 24',
  kite: 'M22 2L31 17L23 42L22 24L21 42L13 17zM22 2V24',
  square: 'M22 4L40 22L22 40L4 22zM22 4V40',
  triangle: 'M3 33L22 13L41 33z',
  flat: 'M6 6H38V38H6zM6 6L38 38M38 6L6 38',
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" className={styles.icon} viewBox="0 0 44 44">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}
