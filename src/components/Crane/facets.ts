export type Point = readonly [x: number, y: number];

export interface Facet {
  points: readonly Point[];
  fill: string;
}

/** The crane on the first screen, copied from the reference. Drawn in this order. */
export const FACETS: readonly Facet[] = [
  { points: [[452, 392], [560, 430], [742, 40]], fill: '#e4482f' },
  { points: [[452, 392], [742, 40], [500, 330]], fill: '#b92612' },
  { points: [[520, 500], [560, 418], [872, 232]], fill: '#ffffff' },
  { points: [[520, 500], [872, 232], [566, 506]], fill: '#c4c2be' },
  { points: [[400, 500], [372, 418], [128, 196]], fill: '#dcdbd8' },
  { points: [[400, 500], [128, 196], [352, 508]], fill: '#c4c2be' },
  { points: [[128, 196], [196, 258], [30, 292]], fill: '#ffffff' },
  { points: [[128, 196], [158, 224], [30, 292]], fill: '#dcdbd8' },
  { points: [[352, 508], [400, 400], [462, 600]], fill: '#f3f3f1' },
  { points: [[566, 506], [524, 400], [462, 600]], fill: '#dcdbd8' },
  { points: [[400, 400], [524, 400], [462, 600]], fill: '#ffffff' },
  { points: [[380, 424], [462, 470], [300, -30]], fill: '#ffffff' },
  { points: [[462, 470], [300, -30], [546, 420]], fill: '#dcdbd8' },
  { points: [[462, 470], [546, 420], [536, 440], [462, 492]], fill: '#c4c2be' },
  { points: [[380, 424], [462, 470], [462, 492], [384, 444]], fill: '#dcdbd8' },
];

/** The shadow does not flap. It only moves with the whole crane. */
export const SHADOW: readonly (readonly Point[])[] = [
  [[380, 424], [300, -30], [546, 420]],
  [[452, 392], [742, 40], [560, 430]],
  [[520, 500], [872, 232], [566, 506]],
  [[352, 508], [128, 196], [400, 460]],
  [[352, 508], [462, 600], [566, 506]],
  [[128, 196], [196, 258], [30, 292]],
];

export const toPoints = (points: readonly Point[]) => points.map((p) => p.join(',')).join(' ');
