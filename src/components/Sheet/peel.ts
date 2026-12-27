export interface SheetSize {
  width: number;
  height: number;
  /** How far the corner is folded at rest. */
  corner: number;
}

/** The SVG shapes of a sheet with its bottom right corner folded over by `c`. */
export function peelShapes({ width: w, height: h }: SheetSize, c: number) {
  return {
    body: `0,0 ${w},0 ${w},${h - c} ${w - c},${h} 0,${h}`,
    dim: `${w},${h - c} ${w - c},${h} ${w - c * 1.04},${h - c * 1.04}`,
    fold: `${w},${h - c} ${w - c},${h} ${w - c},${h - c}`,
    mark: `translate(${w - c} ${h - c})`,
  };
}
