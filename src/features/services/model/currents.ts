interface CurrentsOptions {
  count: number;
  /** Height of each row of the list, which is where each current starts. */
  rowHeight: number;
  /** Distance between the currents after they meet. */
  gap: number;
  /** Height where the currents leave the page, from the top of the list. */
  exit: number;
}

/** Width of the drawing. The SVG stretches to the available space. */
export const CURRENTS_WIDTH = 1000;

/**
 * One path per application: each starts at its row and runs next to the others
 * without touching them. Negative heights are above the list.
 */
export const getCurrentPaths = ({
  count,
  rowHeight,
  gap,
  exit,
}: CurrentsOptions) => {
  return Array.from({ length: count }, (_, index) => {
    const start = (index + 0.5) * rowHeight;
    const end = exit + (index - (count - 1) / 2) * gap;
    return `M0 ${start}C380 ${start} 420 ${end} 760 ${end}H${CURRENTS_WIDTH}`;
  });
};
