import { useRef, type RefObject } from 'react';
import { labels } from '../../labels';
import styles from './Crane.module.css';
import { FACETS, SHADOW, toPoints } from './facets';
import { useCrane } from './useCrane';

export function Crane({ hero }: { hero: RefObject<HTMLElement | null> }) {
  const tilt = useRef<HTMLSpanElement>(null);
  const facets = useRef<SVGGElement>(null);
  const flap = useCrane({ hero, tilt, facets });

  return (
    <button type="button" className={styles.button} aria-label={labels.flap} onClick={flap}>
      <span ref={tilt} className={styles.tilt}>
        <svg className={styles.svg} role="img" aria-label={labels.crane} viewBox="0 -50 900 700">
          <defs>
            <filter id="crane-shadow" x="-30%" y="-30%" width="160%" height="170%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>
          <g filter="url(#crane-shadow)" opacity=".2" transform="translate(26 34)">
            {SHADOW.map((points, i) => (
              <polygon key={i} points={toPoints(points)} fill="#000" />
            ))}
          </g>
          <g ref={facets}>
            {FACETS.map((facet, i) => (
              <polygon key={i} points={toPoints(facet.points)} fill={facet.fill} />
            ))}
          </g>
        </svg>
      </span>
    </button>
  );
}
