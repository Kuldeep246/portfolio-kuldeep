import styles from './Letter.module.css';

const CREASES = [
  'M0 0L600 600',
  'M600 0L0 600',
  'M300 0L300 600',
  'M0 300L600 300',
  'M0 0L300 124',
  'M0 0L124 300',
  'M600 0L300 124',
  'M600 0L476 300',
  'M0 600L300 476',
  'M0 600L124 300',
  'M600 600L300 476',
  'M600 600L476 300',
];

/** The unfolded sheet the letter is written on, with the creases of the crane. */
export function LetterPaper() {
  return (
    <svg aria-hidden="true" className={styles.paper} viewBox="0 0 600 600">
      <defs>
        <filter id="letter-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <rect x="14" y="26" width="580" height="580" filter="url(#letter-shadow)" opacity=".2" />
      <rect width="600" height="600" fill="var(--paper)" />
      <g stroke="var(--crease)" strokeWidth="1.5" opacity="0.55">
        {CREASES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
