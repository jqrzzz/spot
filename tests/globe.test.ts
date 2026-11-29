import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  LANDMASSES,
  clipLine,
  clipRing,
  densify,
  lonDelta,
  orientCCW,
  prepareLandmasses,
  project,
  ringArea,
  rotate,
  slerp,
  smoothRing,
  toLonLat,
  toVec3,
  viewRot,
  rotateVec,
  shapePath,
  type LonLat,
  type Pt,
  type View,
} from '../src/atlas/globe.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} ≈ ${b}`);

/** Shoelace area of a unit-disk ring (x right, y up). */
const area = (r: Pt[]) => r.reduce((s, p, i) => s + (p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1]), 0) / 2;

test('rotate: the view centre faces the viewer, east is right, north is up', () => {
  const view: View = { lon: 40, lat: 25 };
  const c = rotate(40, 25, view);
  near(c[0], 0);
  near(c[1], 0);
  near(c[2], 1);
  const east = project(130, 0, { lon: 40, lat: 0 }, 100, 200, 200);
  near(east.x, 300);
  near(east.y, 200);
  near(east.z, 0);
  const north = project(0, 90, { lon: 0, lat: 0 }, 100, 200, 200);
  near(north.x, 200);
  near(north.y, 100);
  const back = project(-140, -25, view, 1);
  near(back.z, -1);
});

test('toLonLat inverts toVec3; slerp hits both ends and stays on the sphere', () => {
  const [lo, la] = toLonLat(toVec3(-150, -6));
  near(lo, -150);
  near(la, -6);
  const a = toVec3(-20, 84);
  const b = toVec3(-150, -6);
  for (const t of [0, 0.25, 0.5, 1]) {
    const v = slerp(a, b, t);
    near(Math.hypot(...v), 1, 1e-9);
  }
  near(slerp(a, b, 0)[0], a[0]);
  near(slerp(a, b, 1)[1], b[1]);
});

test('lonDelta takes the short way round', () => {
  assert.equal(lonDelta(170, -170), 20);
  assert.equal(lonDelta(-170, 170), -20);
  assert.equal(lonDelta(0, 90), 90);
});

test('orientCCW and smoothRing', () => {
  const cw: LonLat[] = [[0, 0], [0, 10], [10, 10], [10, 0]];
  assert.ok(ringArea(cw) < 0);
  assert.ok(ringArea(orientCCW(cw)) > 0);
  const s = smoothRing(orientCCW(cw), 2);
  assert.equal(s.length, 16);
  assert.ok(ringArea(s) > 0 && ringArea(s) < 100);
});

test('densify: no edge longer than the step', () => {
  const d = densify([[0, 0], [10, 0], [10, 7]], 2);
  for (let i = 0; i < d.length; i++) {
    const a = d[i];
    const b = d[(i + 1) % d.length];
    assert.ok(Math.hypot(b[0] - a[0], b[1] - a[1]) <= 2 + 1e-9);
  }
});

const ringVecs = (ring: LonLat[], view: View) => densify(orientCCW(ring), 1).map(([lo, la]) => rotate(lo, la, view));

test('clipRing: fully visible, fully hidden', () => {
  const sq: LonLat[] = [[-10, -10], [10, -10], [10, 10], [-10, 10]];
  const vis = clipRing(ringVecs(sq, { lon: 0, lat: 0 }));
  assert.equal(vis.length, 1);
  assert.ok(area(vis[0]) > 0);
  assert.deepEqual(clipRing(ringVecs(sq, { lon: 180, lat: 0 })), []);
});

test('clipRing: a ring straddling the limb is cut and closed along the limb', () => {
  // A band from lon 60..120 viewed from lon 0: the part past lon 90 is hidden.
  const band: LonLat[] = [[60, -20], [120, -20], [120, 20], [60, 20]];
  const out = clipRing(ringVecs(band, { lon: 0, lat: 0 }));
  assert.equal(out.length, 1);
  const r = out[0];
  for (const p of r) assert.ok(Math.hypot(p[0], p[1]) <= 1 + 1e-9);
  assert.ok(r.some((p) => Math.abs(Math.hypot(p[0], p[1]) - 1) < 1e-9), 'has limb points');
  assert.ok(area(r) > 0, 'stays counter-clockwise');
  // Max x is the limb (x = 1 at the equator).
  near(Math.max(...r.map((p) => p[0])), 1, 1e-3);
});

test('clipRing: a C-shape whose two arms poke out gives two pieces', () => {
  // A "C" open to the west, centred on lon 90 viewed from lon 0: only the two arm tips (west of 90°) show.
  const c: LonLat[] = [
    [70, 30], [110, 30], [110, -30], [70, -30], [70, -20], [100, -20], [100, 20], [70, 20],
  ];
  const out = clipRing(ringVecs(c, { lon: 0, lat: 0 }));
  assert.equal(out.length, 2);
  for (const r of out) assert.ok(area(r) > 0);
});

test('clipRing: Antarctica (a ring around the pole) clips cleanly from below', () => {
  const ant = LANDMASSES.find((l) => l.id === 'antarctica')!.rings[0];
  const out = clipRing(ringVecs(ant, { lon: 30, lat: -60 }));
  assert.ok(out.length >= 1);
  assert.ok(out.reduce((s, r) => s + area(r), 0) > 0.2);
});

test('clipLine keeps only visible runs, ending on the limb', () => {
  const meridian: LonLat[] = [];
  for (let la = -80; la <= 80; la += 5) meridian.push([0, la]);
  const runs = clipLine(meridian.map(([lo, la]) => rotate(lo, la, { lon: 0, lat: 40 })));
  assert.equal(runs.length, 1);
  const last = runs[0][0];
  near(Math.hypot(last[0], last[1]), 1, 1e-9);
});

test('every landmass projects to valid path data from several views', () => {
  const shapes = prepareLandmasses();
  for (const view of [{ lon: 0, lat: 0 }, { lon: -150, lat: -20 }, { lon: 100, lat: 60 }, { lon: 179, lat: -60 }]) {
    const m = viewRot(view);
    for (const s of shapes) {
      const d = shapePath(s.rings, m, 100, 0, 0);
      assert.ok(!/NaN|Infinity/.test(d), `${s.id} @ ${view.lon},${view.lat}`);
    }
  }
  // Sanity: Africa faces you when you look at lon 20, lat 0.
  const africa = shapes.find((s) => s.id === 'africa')!;
  const m = viewRot({ lon: 20, lat: 0 });
  assert.ok(africa.rings[0].every((v) => rotateVec(v, m)[2] > 0));
});
