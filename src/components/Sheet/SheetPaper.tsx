import { peelShapes, type SheetSize } from './peel';
import styles from './Sheet.module.css';

interface Props {
  size: SheetSize;
  side: 'front' | 'back';
  /** Words on the corner. Without them it shows an arrow. */
  cornerText?: string | undefined;
}

/** The paper itself: the sheet, the folded corner, and the shade under the corner. */
export function SheetPaper({ size, side, cornerText }: Props) {
  const { width, height, corner } = size;
  const shapes = peelShapes(size, corner);
  const front = side === 'front';
  const markColor = front ? '#ffffff' : 'var(--ink)';
  const arrowAt = corner > 100 ? 'translate(18 15)' : 'translate(15 13)';

  return (
    <svg aria-hidden="true" className={styles.paper} width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <polygon data-peel="body" points={shapes.body} fill={front ? 'var(--paper)' : 'var(--red)'} />
      <polygon data-peel="dim" points={shapes.dim} fill="#000" opacity=".16" transform="translate(-7 -5)" />
      <polygon data-peel="fold" points={shapes.fold} fill={front ? 'var(--corner)' : 'var(--paper)'} />
      <g data-peel="mark" transform={shapes.mark}>
        {cornerText ? (
          <text x="26" y="50" className={styles.cornerText} fill={markColor}>
            {cornerText}
          </text>
        ) : (
          <path
            transform={arrowAt}
            d="M5 17C5 9 10 6 18 7M13 3l5 4l-4 5"
            fill="none"
            stroke={markColor}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
    </svg>
  );
}
