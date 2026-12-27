import { useImperativeHandle, useRef, type Ref } from 'react';
import type { Stage } from '../../lib/stages';
import styles from './FoldedPaper.module.css';

export interface FoldedPaperHandle {
  /** Draws the paper between two stages. 0 is the first one, 1 is the second. */
  draw: (from: Stage, to: Stage, progress: number) => void;
}

interface Props {
  /** Unique on the page. */
  id: string;
  /** The stage drawn at first. */
  stage: Stage;
  viewBox: string;
  label?: string;
  ref: Ref<FoldedPaperHandle>;
}

export function FoldedPaper({ id, stage, viewBox, label, ref }: Props) {
  const shadow = useRef<SVGGElement>(null);
  const face = useRef<SVGGElement>(null);

  useImperativeHandle(ref, () => ({
    draw(from, to, progress) {
      from.forEach(([points, rgb], i) => {
        const [toPoints, toRgb] = to[i]!;
        const mix = (value: number, target: number) => value + (target - value) * progress;
        const moved = points.map((v, n) => mix(v, toPoints[n]!).toFixed(1)).join(',');
        const color = `rgb(${rgb.map((v, n) => Math.round(mix(v, toRgb[n]!))).join(',')})`;
        shadow.current?.children[i]?.setAttribute('points', moved);
        const polygon = face.current?.children[i];
        polygon?.setAttribute('points', moved);
        polygon?.setAttribute('fill', color);
        polygon?.setAttribute('stroke', color);
      });
    },
  }), []);

  return (
    <svg
      className={styles.svg}
      viewBox={viewBox}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <defs>
        <filter id={id} x="-20%" y="-20%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g ref={shadow} filter={`url(#${id})`} opacity=".2" transform="translate(14 22)">
        {stage.map(([points], i) => (
          <polygon key={i} points={points.join(',')} />
        ))}
      </g>
      <g ref={face}>
        {stage.map(([points, rgb], i) => {
          const color = `rgb(${rgb.join(',')})`;
          return (
            <polygon
              key={i}
              points={points.join(',')}
              fill={color}
              stroke={color}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          );
        })}
      </g>
    </svg>
  );
}
