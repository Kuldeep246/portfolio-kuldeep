/** Cubic ease in and out. */
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
