/** Level-map node layout (pure maths, no DOM). */

const LANDSCAPE: [number, number][] = [
  [0.12, 0.66],
  [0.31, 0.36],
  [0.5, 0.64],
  [0.69, 0.36],
  [0.88, 0.62],
];
const PORTRAIT: [number, number][] = [
  [0.3, 0.12],
  [0.7, 0.31],
  [0.32, 0.5],
  [0.68, 0.69],
  [0.4, 0.88],
];

/**
 * Node positions (fractions of the path area) and node size for n levels.
 *  - 5 levels: the hand-tuned path.
 *  - up to 6: one zigzag line.
 *  - more: a serpentine that snakes back and forth in rows (landscape) or rows of 3 (portrait).
 */
export function pathLayout(n: number, W: number, H: number): { pts: [number, number][]; size: number } {
  const wide = W / H >= 1.05;
  const clampSize = (v: number) => Math.round(Math.max(64, Math.min(150, v)));
  if (n === 5) return { pts: wide ? LANDSCAPE : PORTRAIT, size: clampSize(Math.min(W, H) * (wide ? 0.24 : 0.17)) };
  if (n <= 6) {
    const pts: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1);
      const zig = i % 2 === 0;
      pts.push(wide ? [0.1 + t * 0.8, zig ? 0.66 : 0.36] : [zig ? 0.3 : 0.7, 0.11 + t * 0.78]);
    }
    return { pts, size: clampSize(Math.min(W, H) * (wide ? 0.24 : 0.17) * Math.min(1, 5.5 / Math.max(1, n))) };
  }
  // Balanced grid: more columns on wide screens, rows of three on tall ones.
  const cols = wide ? Math.max(3, Math.min(6, Math.round(Math.sqrt((n * W) / H) * 0.95))) : 3;
  const rows = Math.ceil(n / cols);
  const x0 = wide ? 0.09 : 0.18;
  const x1 = 1 - x0;
  const y0 = wide ? 0.2 : 0.09;
  const y1 = wide ? 0.82 : 0.91;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols);
    let c = i % cols;
    if (r % 2 === 1) c = cols - 1 - c; // snake back
    const fx = cols === 1 ? 0.5 : c / (cols - 1);
    const fy = rows === 1 ? 0.5 : r / (rows - 1);
    // a gentle wave inside each row so the path feels hand-drawn
    const wobble = (c % 2 ? 1 : -1) * (wide ? 0.05 : 0.025);
    pts.push([x0 + fx * (x1 - x0), y0 + fy * (y1 - y0) + wobble]);
  }
  const cellW = ((x1 - x0) * W) / Math.max(1, cols - 1);
  const cellH = ((y1 - y0) * H) / Math.max(1, rows - 1);
  return { pts, size: Math.round(Math.max(56, Math.min(132, cellW * 0.64, cellH * 0.6, Math.min(W, H) * 0.24))) };
}
