/**
 * Globe geometry: a tiny orthographic projection, written by hand (no map libraries).
 *
 * Conventions
 *  - Geographic points are [lon, lat] in degrees (lon may run past ±180 so a ring can cross
 *    the date line without jumping).
 *  - World vectors are unit Vec3s: x = cos(lat)·sin(lon), y = sin(lat), z = cos(lat)·cos(lon).
 *  - A View says which point faces the viewer. Rotated ("view") vectors have x → right, y → up
 *    and z → towards the viewer, so a point is on the visible hemisphere when z > 0 and its
 *    orthographic position on a unit disk is simply (x, y).
 *
 * Everything here is pure (no DOM) so it can be unit-tested with Node.
 */

export type LonLat = readonly [number, number];
export type Vec3 = [number, number, number];
export type Pt = [number, number];

export interface View {
  /** Longitude at the centre of the disk, degrees. */
  lon: number;
  /** Latitude at the centre of the disk (the tilt), degrees. */
  lat: number;
}

export const DEG = Math.PI / 180;
const TAU = Math.PI * 2;

export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));

/** Wrap an angle in degrees to [-180, 180). */
export function wrapLon(lon: number): number {
  return ((((lon + 180) % 360) + 360) % 360) - 180;
}

/** Signed shortest turn (degrees) from longitude a to longitude b. */
export function lonDelta(a: number, b: number): number {
  return wrapLon(b - a);
}

/** World unit vector for a lon/lat (degrees). */
export function toVec3(lon: number, lat: number): Vec3 {
  const l = lon * DEG;
  const p = lat * DEG;
  const c = Math.cos(p);
  return [c * Math.sin(l), Math.sin(p), c * Math.cos(l)];
}

/** Lon/lat (degrees) of a world vector (need not be unit length). */
export function toLonLat(v: Vec3): [number, number] {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [Math.atan2(v[0], v[2]) / DEG, Math.asin(clamp(v[1] / len, -1, 1)) / DEG];
}

/** Precomputed rotation for a view. */
export interface ViewRot {
  cl: number;
  sl: number;
  cp: number;
  sp: number;
}

export function viewRot(view: View): ViewRot {
  return { cl: Math.cos(view.lon * DEG), sl: Math.sin(view.lon * DEG), cp: Math.cos(view.lat * DEG), sp: Math.sin(view.lat * DEG) };
}

/** Rotate a world vector into view space (spin by -lon about the pole, then tilt by lat). */
export function rotateVec(v: Vec3, m: ViewRot): Vec3 {
  const x1 = v[0] * m.cl - v[2] * m.sl;
  const z1 = v[0] * m.sl + v[2] * m.cl;
  return [x1, v[1] * m.cp - z1 * m.sp, v[1] * m.sp + z1 * m.cp];
}

/** View-space vector for a lon/lat. */
export function rotate(lon: number, lat: number, view: View): Vec3 {
  return rotateVec(toVec3(lon, lat), viewRot(view));
}

export interface Projected {
  /** Screen position (y grows downwards). */
  x: number;
  y: number;
  /** Depth: 1 = facing the viewer, 0 = on the limb, < 0 = far side. */
  z: number;
}

/** Orthographic projection of a lon/lat onto a globe of radius r centred on (cx, cy). */
export function project(lon: number, lat: number, view: View, r: number, cx = 0, cy = 0): Projected {
  const v = rotate(lon, lat, view);
  return { x: cx + v[0] * r, y: cy - v[1] * r, z: v[2] };
}

/** Spherical interpolation between two unit vectors. */
export function slerp(a: Vec3, b: Vec3, t: number): Vec3 {
  const dot = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1);
  const om = Math.acos(dot);
  if (om < 1e-6) return [a[0], a[1], a[2]];
  const s = Math.sin(om);
  const ka = Math.sin((1 - t) * om) / s;
  const kb = Math.sin(t * om) / s;
  return [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb];
}

/** Angle between two lon/lat points, in degrees. */
export function arcDistance(a: LonLat, b: LonLat): number {
  const va = toVec3(a[0], a[1]);
  const vb = toVec3(b[0], b[1]);
  return Math.acos(clamp(va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2], -1, 1)) / DEG;
}

/* ------------------------------------------------------------------ rings */

/** Signed planar area of a closed lon/lat ring (positive = counter-clockwise seen from outside). */
export function ringArea(ring: readonly LonLat[]): number {
  let a = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % ring.length];
    a += x1 * y2 - x2 * y1;
  }
  return a / 2;
}

/** The ring wound counter-clockwise (interior on the left), which the clipper relies on. */
export function orientCCW(ring: readonly LonLat[]): LonLat[] {
  return ringArea(ring) < 0 ? [...ring].reverse() : [...ring];
}

/** Chaikin corner-cutting: turns a hand-placed polygon into a soft, rounded blob. */
export function smoothRing(ring: readonly LonLat[], iterations = 2): LonLat[] {
  let pts: LonLat[] = [...ring];
  for (let k = 0; k < iterations; k++) {
    const out: LonLat[] = [];
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % pts.length];
      out.push([x1 * 0.75 + x2 * 0.25, y1 * 0.75 + y2 * 0.25], [x1 * 0.25 + x2 * 0.75, y1 * 0.25 + y2 * 0.75]);
    }
    pts = out;
  }
  return pts;
}

/** Insert points so no edge of the ring (or line) is longer than `step` degrees. */
export function densify(pts: readonly LonLat[], step = 3, closed = true): LonLat[] {
  const out: LonLat[] = [];
  const n = pts.length;
  const edges = closed ? n : n - 1;
  for (let i = 0; i < edges; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const k = Math.max(1, Math.ceil(len / step));
    for (let j = 0; j < k; j++) out.push([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]);
  }
  if (!closed && n) out.push(pts[n - 1]);
  return out;
}

/** Where the great-circle edge p→q crosses the limb (z = 0), as a point on the unit circle. */
function limbCrossing(p: Vec3, q: Vec3): Pt | null {
  const t = p[2] / (p[2] - q[2]);
  const x = p[0] + (q[0] - p[0]) * t;
  const y = p[1] + (q[1] - p[1]) * t;
  const len = Math.hypot(x, y);
  return len < 1e-12 ? null : [x / len, y / len];
}

const angleOf = (p: Pt): number => Math.atan2(p[1], p[0]);

/** Points along the limb, counter-clockwise from angle a0 by `sweep` radians (endpoints excluded). */
function limbArc(a0: number, sweep: number, stepRad = 4 * DEG): Pt[] {
  const k = Math.ceil(sweep / stepRad);
  const out: Pt[] = [];
  for (let i = 1; i < k; i++) {
    const a = a0 + (sweep * i) / k;
    out.push([Math.cos(a), Math.sin(a)]);
  }
  return out;
}

/**
 * Clip a closed ring of view-space vectors (wound counter-clockwise) to the visible hemisphere.
 * Returns zero or more closed rings on the unit disk (x right, y up). Where the ring dips
 * behind the globe it is cut at the limb and closed again along the limb, so shapes stay solid
 * and clean right up to the edge.
 */
export function clipRing(pts: readonly Vec3[]): Pt[][] {
  const n = pts.length;
  if (n < 3) return [];
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (pts[i][2] <= 0) {
      start = i;
      break;
    }
  }
  if (start < 0) return [pts.map((p) => [p[0], p[1]] as Pt)];

  // Walk from a hidden point so every visible run is complete: entry … exit.
  const runs: { pts: Pt[]; entry: number; exit: number }[] = [];
  let cur: Pt[] | null = null;
  for (let k = 0; k < n; k++) {
    const p = pts[(start + k) % n];
    const q = pts[(start + k + 1) % n];
    const pv = p[2] > 0;
    const qv = q[2] > 0;
    if (pv && cur) cur.push([p[0], p[1]]);
    if (pv !== qv) {
      const c = limbCrossing(p, q);
      if (!c) continue;
      if (!pv) cur = [c];
      else if (cur) {
        cur.push(c);
        runs.push({ pts: cur, entry: angleOf(cur[0]), exit: angleOf(c) });
        cur = null;
      }
    }
  }
  if (!runs.length) return [];

  // Stitch runs: after each exit, follow the limb counter-clockwise to the next entry.
  const used = runs.map(() => false);
  const out: Pt[][] = [];
  for (let s0 = 0; s0 < runs.length; s0++) {
    if (used[s0]) continue;
    const ring: Pt[] = [];
    let s = s0;
    for (let guard = 0; guard <= runs.length; guard++) {
      used[s] = true;
      ring.push(...runs[s].pts);
      const ex = runs[s].exit;
      let best = -1;
      let bestD = Infinity;
      for (let j = 0; j < runs.length; j++) {
        if (used[j] && j !== s0) continue;
        let d = (runs[j].entry - ex) % TAU;
        if (d < 0) d += TAU;
        if (d < bestD) {
          bestD = d;
          best = j;
        }
      }
      if (best < 0) break;
      ring.push(...limbArc(ex, bestD));
      if (best === s0) break;
      s = best;
    }
    if (ring.length >= 3) out.push(ring);
  }
  return out;
}

/** Clip an open polyline of view-space vectors to the visible hemisphere: visible runs only. */
export function clipLine(pts: readonly Vec3[]): Pt[][] {
  const out: Pt[][] = [];
  let cur: Pt[] | null = null;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const vis = p[2] > 0;
    if (vis) {
      if (!cur) {
        cur = [];
        if (i > 0) {
          const c = limbCrossing(pts[i - 1], p);
          if (c) cur.push(c);
        }
      }
      cur.push([p[0], p[1]]);
    } else if (cur) {
      const c = limbCrossing(pts[i - 1], p);
      if (c) cur.push(c);
      out.push(cur);
      cur = null;
    }
  }
  if (cur) out.push(cur);
  return out.filter((r) => r.length >= 2);
}

const r1 = (v: number): number => Math.round(v * 10) / 10;

/** SVG path data for unit-disk rings drawn on a globe of radius r at (cx, cy). */
export function ringsToPath(rings: readonly Pt[][], r: number, cx: number, cy: number, closed = true): string {
  let d = '';
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i++) d += `${i ? 'L' : 'M'}${r1(cx + ring[i][0] * r)} ${r1(cy - ring[i][1] * r)}`;
    if (closed) d += 'Z';
  }
  return d;
}

/* ------------------------------------------------------------------ prepared shapes */

/** A shape ready for fast per-frame projection: densified world vectors. */
export interface Prepared {
  id: string;
  fill: string;
  rings: Vec3[][];
}

export function prepareRings(rings: readonly (readonly LonLat[])[], o: { smooth?: number; step?: number } = {}): Vec3[][] {
  return rings.map((ring) => densify(smoothRing(orientCCW(ring), o.smooth ?? 2), o.step ?? 2.5).map(([lo, la]) => toVec3(lo, la)));
}

/** Project prepared rings for a view and return SVG path data. */
export function shapePath(rings: readonly Vec3[][], m: ViewRot, r: number, cx: number, cy: number): string {
  let d = '';
  for (const ring of rings) d += ringsToPath(clipRing(ring.map((v) => rotateVec(v, m))), r, cx, cy);
  return d;
}

/** Lat/lon grid lines (as world-vector polylines). */
export function graticule(lonStep = 30, latStep = 30): Vec3[][] {
  const lines: Vec3[][] = [];
  for (let lon = -180; lon < 180; lon += lonStep) {
    const l: LonLat[] = [];
    for (let lat = -80; lat <= 80; lat += 4) l.push([lon, lat]);
    lines.push(l.map(([a, b]) => toVec3(a, b)));
  }
  for (let lat = -90 + latStep; lat < 90; lat += latStep) {
    const l: LonLat[] = [];
    for (let lon = -180; lon <= 180; lon += 4) l.push([lon, lat]);
    lines.push(l.map(([a, b]) => toVec3(a, b)));
  }
  return lines;
}

export function linesPath(lines: readonly Vec3[][], m: ViewRot, r: number, cx: number, cy: number): string {
  let d = '';
  for (const line of lines) d += ringsToPath(clipLine(line.map((v) => rotateVec(v, m))), r, cx, cy, false);
  return d;
}

/* ------------------------------------------------------------------ continents */

/** A small rounded island: a wobbly circle of radius `r` degrees around lon/lat. */
export function blob(lon: number, lat: number, r: number, seed = 1, wobble = 0.16, rx = 1): LonLat[] {
  const out: LonLat[] = [];
  const k = Math.cos(lat * DEG) || 1;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    const w = 1 + wobble * Math.sin(a * 3 + seed) + wobble * 0.5 * Math.cos(a * 2 + seed * 1.7);
    out.push([lon + (Math.cos(a) * r * w * rx) / k, lat + Math.sin(a) * r * w]);
  }
  return out;
}

export interface Landmass {
  id: string;
  fill: string;
  rings: LonLat[][];
}

/*
 * Hand-authored, simplified outlines (lon, lat). They are deliberately loose — a picture-book
 * globe — but keep each continent's tell-tale silhouette (Florida, Hudson Bay, Italy's boot,
 * the Horn of Africa, India, Arabia, the Gulf of Carpentaria…).
 */
const NORTH_AMERICA: LonLat[] = [
  [-166, 68.5], [-163, 70.3], [-156, 71.3], [-145, 70], [-136, 69], [-128, 70], [-117, 68.8], [-108, 68.3], [-98, 67.8],
  [-94, 71.5], [-88, 68.5], [-82, 69.5], [-80, 63.5], [-86, 64], [-92, 62], [-94, 59], [-92.5, 57], [-87, 55.5], [-82, 55],
  [-80, 51.5], [-78, 56], [-76.5, 60], [-78, 62.3], [-73, 62], [-69, 59], [-65, 60.3], [-61.5, 56], [-56, 52], [-60, 48.5],
  [-64.5, 47.5], [-61, 45.5], [-66, 44], [-70, 43.5], [-70.5, 41.8], [-74, 40.5], [-76, 38], [-76, 35], [-81, 31.5],
  [-80.2, 27], [-80.5, 25.2], [-82, 26.5], [-82.8, 28.5], [-84.5, 30], [-89, 30.2], [-94, 29.5], [-97.3, 27], [-97.7, 22],
  [-96, 19], [-94, 18.3], [-91, 19], [-90.3, 21], [-87, 21.5], [-88, 18], [-88.5, 16], [-84, 15.5], [-83.5, 11], [-81.5, 9],
  [-79, 9.5], [-77.5, 8.5], [-78, 7.5], [-80.5, 7.3], [-85.5, 10], [-87.5, 13], [-91.5, 14], [-94.5, 16], [-97, 15.8],
  [-101, 17.5], [-105.5, 20.5], [-105.5, 23], [-109.5, 26.5], [-112.5, 29.5], [-114.8, 31.5], [-113, 28], [-110, 23],
  [-112, 24.8], [-114.5, 28], [-115.5, 30.3], [-117.2, 32.6], [-120.6, 34.5], [-122.5, 37.5], [-124.2, 40.5], [-124.2, 43.5],
  [-124, 46.2], [-124.7, 48.4], [-123, 49], [-127.5, 50.5], [-130.5, 54], [-133, 56.8], [-137, 58.5], [-141, 60], [-147, 61],
  [-151, 59.5], [-154, 57.5], [-158, 56.5], [-162, 55], [-158.5, 57.8], [-162, 59.5], [-165, 60.8], [-164.5, 63.2],
  [-161, 64.5], [-166.5, 65.5], [-164, 66.5],
];

const ARCTIC_ISLANDS: LonLat[][] = [
  // Baffin Island
  [[-90, 72], [-80, 73.7], [-71, 71], [-66.5, 68], [-62, 66.5], [-65, 63], [-71, 63], [-77, 64.5], [-73, 67], [-81, 69.5], [-86, 70]],
  // Victoria Island
  [[-118, 71], [-110, 73], [-102, 72], [-104, 69], [-112, 68.5], [-117, 69]],
  // Ellesmere Island
  [[-90, 77], [-82, 80], [-70, 82.5], [-62, 82.3], [-72, 79], [-78, 77]],
];

const CARIBBEAN: LonLat[][] = [
  [[-85, 21.8], [-82, 23.2], [-77, 22.2], [-74.2, 20.2], [-77.5, 19.9], [-80.5, 21.8], [-84, 21.9]],
  [[-74.4, 19.8], [-72, 20], [-68.5, 18.6], [-71, 18], [-74.2, 18.4]],
];

const GREENLAND: LonLat[] = [
  [-73, 78.5], [-67, 80.5], [-60, 82], [-45, 83], [-30, 83.5], [-20, 82], [-18, 79], [-19.5, 75], [-22, 72], [-24.5, 69],
  [-32, 67.8], [-38, 65.8], [-41, 63.5], [-43, 60], [-46, 60.8], [-49.5, 62.5], [-51.5, 64.5], [-53.5, 67], [-53, 69.5],
  [-55, 71.5], [-57, 74.5], [-62, 76], [-68, 77],
];

const SOUTH_AMERICA: LonLat[] = [
  [-77.5, 8.5], [-75, 11], [-72, 12], [-71.5, 10.8], [-68, 10.5], [-64, 10.7], [-61, 10.5], [-58, 6.8], [-54, 5.8],
  [-51.5, 4.2], [-50, 1.8], [-49.5, -0.5], [-44.5, -2.5], [-40, -3], [-35, -5.5], [-35.2, -9], [-38.5, -13], [-39, -17.5],
  [-40.5, -21], [-42, -23], [-46, -24], [-48.5, -26.5], [-48.8, -28.5], [-51, -31], [-53, -34], [-57, -35], [-56.7, -36.5],
  [-58, -38.5], [-62, -39], [-62.3, -41], [-65, -41], [-64.5, -42.5], [-65.5, -45], [-67.5, -46.5], [-66, -48],
  [-68.5, -50.5], [-68.5, -52.5], [-71, -54], [-74.5, -52], [-75.5, -48], [-74, -44], [-73.5, -38], [-71.5, -33],
  [-71.5, -28], [-70.3, -18.5], [-75, -15.5], [-77, -12], [-79.5, -7.5], [-81, -5], [-80, -2], [-80, 0.8], [-78.8, 1.8],
  [-77.5, 4], [-77.3, 7],
];

const EUROPE: LonLat[] = [
  [29, 41], [26, 40.5], [23, 40], [24, 38], [22.5, 36.5], [21, 38.5], [19.5, 40.5], [19.3, 42], [16, 43.5], [13.7, 45.5],
  [12.3, 45.3], [13.8, 43.5], [16, 41.5], [18.5, 40.2], [16.5, 38.5], [15.6, 38], [16, 39.5], [14.5, 40.5], [12.5, 41.5],
  [10.5, 43], [8.5, 44.3], [6, 43], [3.5, 43.3], [3.2, 42], [0.8, 41], [-0.3, 39.5], [0, 38.7], [-1.5, 37.2], [-5.3, 36.1],
  [-6.4, 36.8], [-8.8, 37], [-8.8, 40], [-8.8, 42.5], [-9, 43.2], [-6, 43.6], [-1.5, 43.4], [-1.2, 46], [-2.6, 47.5],
  [-4.7, 48.3], [-1.5, 48.7], [0.5, 49.6], [1.6, 50.8], [3.5, 51.4], [4.5, 52.8], [6.8, 53.4], [8.6, 53.9], [8.5, 55.4],
  [8.2, 56.8], [10.5, 57.6], [10.5, 56], [12, 54.4], [14, 54], [18.5, 54.6], [21, 55.2], [21, 56.8], [23.5, 57],
  [24.2, 59.4], [29.5, 60], [23, 59.9], [21.3, 60.8], [21.7, 63], [25.5, 65], [22, 65.8], [19, 63.5], [17.5, 62],
  [17.2, 60.5], [19, 59.8], [16.5, 57.8], [16, 56.2], [13, 55.4], [12.5, 56.5], [11.8, 58], [10.5, 59.2], [8, 58.1],
  [5.5, 58.8], [5, 61], [5.5, 62.5], [8.5, 63.7], [11, 64.9], [13, 66.8], [15.5, 68.5], [19, 69.8], [24, 70.9], [28.5, 71],
  [31, 70], [33, 69.4], [40.5, 67.5], [41, 66.2], [37, 66], [33, 66.5], [34.8, 64.5], [37, 64], [40, 64.6], [44, 66],
  [43.5, 68.5], [46, 68.2], [53, 68.8], [58.5, 68.5], [66, 69.5], [60, 60], [59.5, 55], [58, 52], [53, 51], [51, 47.5],
  [48.5, 46.2], [47.5, 44.5], [47.5, 43], [44, 42.6], [41.5, 41.5], [39, 44], [37.5, 45], [36.5, 45.3], [34, 44.5],
  [33.5, 45], [33, 46], [30.5, 46.5], [29.7, 45.2], [28.7, 44], [28, 42],
];

const EUROPE_ISLANDS: LonLat[][] = [
  // Great Britain
  [[-5.7, 50], [-3, 50.6], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.5, 54.5], [-1.6, 55.6], [-2, 57], [-1.8, 57.6],
    [-3.8, 57.7], [-3, 58.6], [-5, 58.6], [-6.2, 57.5], [-5.6, 56.3], [-4.8, 55], [-3, 54.5], [-3.2, 53.3], [-4.6, 53.2],
    [-4.2, 52.3], [-5.2, 51.7], [-3, 51.5]],
  // Ireland
  [[-6, 52.2], [-6.2, 53.9], [-5.6, 54.6], [-7.2, 55.3], [-8.5, 54.3], [-10, 54.2], [-9.5, 53], [-10.3, 51.8], [-8.5, 51.6]],
  // Iceland
  [[-22.5, 64], [-24, 65.5], [-22.5, 66.4], [-18, 66.2], [-14.5, 66.3], [-13.5, 65], [-15, 64.3], [-19, 63.4]],
  // Sicily, Sardinia+Corsica
  [[12.5, 38.1], [15.6, 38.3], [15.1, 36.7]],
  [[8.4, 41.2], [9.6, 42.9], [9.8, 40.9], [9.5, 39.1], [8.4, 39]],
];

const AFRICA: LonLat[] = [
  [-5.9, 35.8], [-2, 35.1], [1, 36.5], [5, 36.8], [10, 37.3], [11, 35.5], [10.2, 34.2], [11.5, 33], [15.3, 32.3], [19, 30.3],
  [20, 32], [23, 32.6], [25, 31.6], [29, 30.9], [32.3, 31.3], [34.2, 31.3], [34.9, 29.5], [34.3, 27.8], [33, 28.6],
  [33.8, 27], [35.5, 24], [37.2, 21], [38.6, 18], [39.5, 15.5], [42.7, 12.5], [44, 10.5], [51.2, 11.8], [51, 10.3],
  [47.5, 4.7], [43, -0.5], [40.5, -2.5], [39.2, -5], [39.5, -10], [40.5, -14.8], [37, -17.8], [35, -20.8], [35.5, -24],
  [32.7, -26], [32.4, -28.7], [30.5, -31], [27.5, -33.3], [25, -34], [20, -34.8], [18.4, -34], [17.8, -32], [16.5, -28.6],
  [15, -26.5], [14.4, -23], [11.8, -17.2], [12.2, -14], [13.7, -11], [12, -5], [9.5, -2], [9.5, 1], [9.8, 3.5], [8.5, 4.6],
  [6, 4.3], [4.5, 6.3], [1.5, 6.2], [-2, 4.8], [-4, 5.2], [-7.5, 4.4], [-11, 6.8], [-13.3, 8.8], [-15, 11], [-16.8, 13.3],
  [-17.4, 14.8], [-16.5, 16.2], [-16.2, 19], [-17, 21], [-15.5, 24], [-13.5, 27.5], [-9.8, 29.5], [-9.6, 32.5], [-6.8, 34],
];

const MADAGASCAR: LonLat[] = [
  [49.3, -12], [50.5, -15.5], [49.5, -17], [48, -22], [47, -25], [45, -25.5], [43.6, -23], [44.3, -20], [44, -17],
  [46.5, -15.7], [48, -13.5],
];

const ASIA: LonLat[] = [
  [29, 41], [31, 41.2], [35, 42], [38, 41], [41.5, 41.5], [44, 42.6], [47.5, 43], [49.5, 40.5], [49, 38], [51, 36.8],
  [54, 37.3], [53, 40], [52.8, 41.5], [51, 43], [51.5, 45], [53, 46.8], [51, 47.5], [53, 51], [58, 52], [59.5, 55], [60, 60],
  [66, 69.5], [69, 73], [73, 72.5], [72, 68.5], [78, 72.3], [81, 73.5], [87, 74.5], [95, 76], [104, 77.7], [113, 73.7],
  [120, 73], [128, 72.5], [131, 71], [140, 72.5], [150, 71.5], [160, 69.7], [170, 70], [180, 69], [188, 66.5], [184, 65],
  [179, 62.5], [173, 61], [166, 60], [163, 58], [162, 55], [156.5, 51], [156, 57], [159, 61.5], [154, 59.3], [143, 59.3],
  [137, 54], [141, 52], [140, 48], [135, 43], [131, 42.5], [129.5, 41], [129.5, 36], [126.5, 34.5], [126, 37.5],
  [124.5, 40], [121, 40.8], [122, 39], [117.8, 38.5], [119, 37], [122.5, 37], [120, 35], [121.8, 31], [122, 29],
  [119.5, 25.5], [116, 22.8], [113, 22], [110, 21], [109.5, 18.5], [108, 21.5], [106, 20], [106.5, 18], [109, 15],
  [109, 11.5], [105, 8.6], [104.8, 10.5], [102, 12.5], [100.5, 13.5], [99.2, 10], [100.5, 7], [103.5, 1.3], [101, 2.8],
  [98, 8], [98.5, 13], [97.5, 16.5], [94.5, 16], [94, 19], [92.2, 21], [91, 22.5], [88.5, 21.8], [86.5, 20], [84, 18],
  [80.3, 15.5], [80, 10.5], [77.5, 8], [76.3, 10], [74.5, 14.5], [73, 19], [72.8, 21], [70, 22.5], [68.5, 23.5],
  [66.5, 25.5], [62, 25.2], [57.5, 25.5], [56.5, 27], [54, 26.7], [51.5, 27.8], [50, 30], [48, 30], [48.5, 28.5],
  [50.2, 26], [51.5, 24.5], [54, 24], [56, 26], [56.5, 24], [59.8, 22.4], [58, 20.5], [55, 17.2], [52, 16], [48, 14],
  [43.5, 12.7], [42.7, 15.5], [40, 20], [39, 22], [37, 25], [35, 28], [34.9, 29.5], [35, 32.8], [35.9, 35], [36.2, 36.6],
  [34.5, 36.8], [32.5, 36.1], [30.5, 36.5], [28, 36.8], [27.3, 37.8], [26.5, 39.5], [26.2, 40.3], [27.5, 40.4],
];

const ASIA_ISLANDS: LonLat[][] = [
  // Honshu & Kyushu
  [[130.9, 31.5], [131.5, 33.5], [133, 34.3], [135, 33.7], [136.8, 34.5], [139, 34.8], [140.8, 35.7], [141, 38.3],
    [141.9, 40], [141.3, 41.4], [140, 40.7], [139.8, 38.5], [137, 37], [136, 35.7], [133.2, 35.5], [131, 34.3], [129.7, 33.3]],
  // Hokkaido
  [[140, 41.5], [141.2, 41.8], [143.3, 42], [145.5, 43.3], [144.5, 44.2], [141.8, 45.4], [141.4, 43.4], [140.4, 42.8]],
  // Sri Lanka, Taiwan, Hainan
  [[79.8, 6.2], [80.2, 9.6], [81.3, 8.5], [81.8, 7], [80.6, 5.9]],
  [[120.2, 22.8], [121, 25.2], [121.9, 24.7], [120.9, 22]],
  [[108.6, 19.2], [110.5, 20.1], [111, 19.6], [109.5, 18.2]],
  // Sumatra, Borneo, Java, Sulawesi
  [[95.3, 5.6], [97.5, 5.2], [100.4, 2.2], [104, -1.5], [106, -3.2], [105.8, -5.8], [104.5, -5.9], [102.3, -4], [100.3, -1], [98.6, 1.7]],
  [[109, 1.5], [109.6, -1], [110.2, -3], [114.5, -4], [116.5, -2.8], [116.8, -1], [118.8, 1], [117.8, 4], [119, 5.3], [117, 7],
    [115.5, 5.2], [113, 3.2], [111, 1.6]],
  [[105.2, -6.8], [108.5, -6.6], [111, -6.4], [112.6, -6.9], [114.5, -7.8], [112, -8.3], [108.5, -7.8], [106, -7.3]],
  [[119.5, -5.5], [120.4, -2], [121, 1], [124.8, 1.5], [121.5, -1], [123, -4.5], [121, -3.5], [120.5, -5.6]],
  // Philippines (Luzon, Mindanao)
  [[120, 18.5], [122.2, 18.5], [122, 16], [124, 13.8], [122.8, 13], [120.6, 14.2], [120.3, 16]],
  [[122, 7], [125.3, 9.8], [126.5, 7.3], [125.5, 5.8], [123.5, 7.7]],
];

const AUSTRALIA: LonLat[] = [
  [113.5, -22], [114, -26], [115, -30.5], [115, -33.6], [117.8, -35], [122, -34], [124, -33], [126, -32.3], [131, -31.5],
  [134, -32.8], [136, -34.8], [137.8, -32.8], [138, -35.6], [140, -37.8], [143.5, -38.8], [146.3, -39], [149.8, -37.5],
  [150.2, -35.5], [151.5, -33], [153, -31], [153.5, -28], [153, -25], [150.8, -22.5], [149, -20.5], [146.3, -18.5],
  [145.4, -15], [143.5, -14], [142.5, -10.8], [141.6, -13], [141.5, -16.5], [140.5, -17.6], [139, -17], [135.5, -14.8],
  [136.8, -12.2], [134, -11.9], [131, -12.2], [130, -13], [129.5, -15], [127, -13.8], [125, -15], [123.5, -17], [122.2, -18],
  [120, -19.8], [117, -20.6], [114.6, -21.8],
];

const OCEANIA_ISLANDS: LonLat[][] = [
  // New Guinea
  [[131, -1.3], [134, -0.9], [135.5, -3.3], [138, -1.6], [141, -2.6], [145.8, -5], [147.5, -6.2], [147.8, -8], [150, -10.4],
    [146.2, -8.8], [144, -7.6], [143.3, -9], [141, -9.1], [138.8, -8.2], [137.8, -5.4], [134.2, -4], [132.5, -4], [131.3, -2.7]],
  // Tasmania
  [[144.6, -40.7], [148.3, -40.9], [148, -43], [146.8, -43.6], [145.2, -42.2]],
  // New Zealand
  [[172.7, -34.4], [174.6, -36], [176, -37.6], [178.5, -37.7], [177.9, -39.2], [176.9, -39.5], [175.2, -41.6], [174.6, -41.2],
    [175, -39.8], [173.8, -39.2], [174.6, -37.5]],
  [[172.7, -40.5], [174.3, -41.7], [173.2, -43], [172.7, -43.8], [171.2, -44.5], [170.7, -45.9], [169.3, -46.6], [166.5, -46],
    [166.7, -45.2], [168.4, -44], [170.6, -42.8], [172, -41.4]],
];

const ANTARCTICA: LonLat[] = [
  [-180, -78], [-165, -78.5], [-150, -76.5], [-135, -74.5], [-120, -73.5], [-100, -73], [-85, -73.2], [-75, -72], [-68, -70],
  [-62, -66], [-57, -63.3], [-60, -64], [-63, -68], [-62, -74], [-50, -78], [-35, -78], [-25, -75], [-15, -72.5], [0, -70],
  [15, -70], [30, -69.5], [40, -69], [55, -66.5], [70, -67.5], [75, -69], [85, -66.5], [100, -66], [115, -66.5], [130, -66.2],
  [145, -67], [160, -70], [170, -72], [178, -77], [180, -78], [180, -90], [-180, -90],
];

/** Wonder Isles: a little fantasy archipelago in the middle of the Pacific. */
export const WONDER_ISLES = { lon: -150, lat: -6 };
const WONDER: LonLat[][] = [
  blob(-150, -6, 6.2, 1, 0.14, 1.2),
  blob(-140, -1.5, 3.4, 2),
  blob(-159.5, -11.5, 3.6, 3),
  blob(-147, -15.5, 2.6, 4),
  blob(-157.5, 1, 2.3, 5),
  blob(-136.5, -9, 2, 6),
];

/** Every landmass in drawing order, with its pastel fill. */
export const LANDMASSES: Landmass[] = [
  { id: 'antarctica', fill: '#F4F9FF', rings: [ANTARCTICA] },
  { id: 'greenland', fill: '#F4F9FF', rings: [GREENLAND] },
  { id: 'north-america', fill: '#FFCBA8', rings: [NORTH_AMERICA, ...ARCTIC_ISLANDS, ...CARIBBEAN, blob(-155.5, 19.6, 0.9, 7)] },
  { id: 'south-america', fill: '#B9EFCB', rings: [SOUTH_AMERICA] },
  { id: 'europe', fill: '#DCCBFF', rings: [EUROPE, ...EUROPE_ISLANDS] },
  { id: 'africa', fill: '#FFE590', rings: [AFRICA, MADAGASCAR] },
  { id: 'asia', fill: '#FFC2DA', rings: [ASIA, ...ASIA_ISLANDS] },
  { id: 'oceania', fill: '#A8EAD9', rings: [AUSTRALIA, ...OCEANIA_ISLANDS] },
  { id: 'wonder-isles', fill: '#C9F5B8', rings: WONDER },
];

/** Landmasses smoothed, densified and turned into world vectors (do this once). */
export function prepareLandmasses(): Prepared[] {
  return LANDMASSES.map((l) => ({
    id: l.id,
    fill: l.fill,
    // Small islands get less smoothing so they keep their size.
    rings: l.rings.map((ring) => prepareRings([ring], { smooth: ring.length < 10 ? 1 : 2 })[0]),
  }));
}
