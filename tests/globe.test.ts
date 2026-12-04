import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PLACES, findPlace, isPlace, placesIn } from '../src/atlas/places.ts';
import { WORLDS } from '../src/worlds/registry.ts';
import { REGIONS, findRegion, regionName, regionOfWorld } from '../src/atlas/regions.ts';
import { hasGlyph, hasPostcard, placePinArt, postcardArt, stampArt } from '../src/atlas/postcards.ts';
import { __dicts, setLang, t } from '../src/core/i18n.ts';
import {
  LANDMASSES,
  arcDistance,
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

/* ------------------------------------------------------------------ famous places */

test('places: unique ids (regions too), valid lat/lon, a real region, a worlds list', () => {
  assert.ok(PLACES.length >= 14);
  const ids = [...REGIONS.map((r) => r.id), ...PLACES.map((p) => p.id)];
  assert.equal(new Set(ids).size, ids.length, 'ids are unique across regions and places (they share a route)');
  for (const p of PLACES) {
    assert.match(p.id, /^[a-z][a-z-]*$/, p.id);
    assert.ok(Number.isFinite(p.lat) && p.lat >= -90 && p.lat <= 90, `${p.id} lat`);
    assert.ok(Number.isFinite(p.lon) && p.lon >= -180 && p.lon <= 180, `${p.id} lon`);
    assert.ok(REGIONS.some((r) => r.id === p.region), `${p.id} → region ${p.region}`);
    assert.ok(Array.isArray(p.worlds), `${p.id} worlds`);
    assert.match(p.color, /^#[0-9A-Fa-f]{6}$/, `${p.id} colour`);
  }
});

test('places: every place has a name and a spoken teaser in English and Spanish', () => {
  for (const p of PLACES) {
    for (const lang of ['en', 'es'] as const) {
      const name = __dicts[lang][`place.${p.id}`];
      const say = __dicts[lang][`place.${p.id}.say`];
      assert.ok(name && name.length > 2, `${lang} name for ${p.id}`);
      assert.ok(say && say.length > 20 && say.length < 140, `${lang} teaser for ${p.id}`);
    }
    assert.notEqual(__dicts.es[`place.${p.id}.say`], __dicts.en[`place.${p.id}.say`], `${p.id} teaser is translated`);
  }
  for (const k of ['place.soon', 'place.soonSay', 'place.postcard', 'place.listen']) assert.ok(__dicts.en[k] && __dicts.es[k], k);
});

test('places: each has its own postcard, pin glyph and stamp, with clean markup', () => {
  for (const p of PLACES) {
    assert.ok(hasPostcard(p.id), `${p.id} postcard`);
    assert.ok(hasGlyph(p.id), `${p.id} glyph`);
    for (const markup of [postcardArt(p.id), placePinArt(p.id, p.color), stampArt(p.id, p.color)]) {
      assert.ok(markup.length > 200, `${p.id} has a picture`);
      assert.ok(!/NaN|undefined|Infinity|\[object/.test(markup), `${p.id} markup is clean`);
      assert.ok(!/<text\b/.test(markup), `${p.id} has no text in the art`);
    }
  }
});

test('places: pins do not sit on top of region pins or of each other', () => {
  for (const p of PLACES) {
    for (const r of REGIONS) assert.ok(arcDistance([p.lon, p.lat], [r.lon, r.lat]) > 3, `${p.id} vs region ${r.id}`);
    for (const q of PLACES) if (q !== p) assert.ok(arcDistance([p.lon, p.lat], [q.lon, q.lat]) > 3, `${p.id} vs ${q.id}`);
  }
});

test('places open like regions: findRegion, regionName and regionOfWorld know them', () => {
  setLang('en');
  const giza = findRegion('giza');
  assert.ok(giza && isPlace(giza));
  assert.equal(regionName(giza), 'Pyramids of Giza');
  const africa = findRegion('africa')!;
  assert.equal(regionName(africa), 'Africa');
  assert.ok(!isPlace(africa));
  assert.deepEqual(placesIn('europe').map((p) => p.id).sort(), ['eiffel-tower', 'iceland', 'venice']);
  setLang('es');
  assert.equal(regionName(giza), 'Pirámides de Guiza');
  assert.equal(t('place.soon', { place: regionName(giza) }), 'Pirámides de Guiza, muy pronto');
  setLang('en');
  assert.equal(t('place.soon', { place: regionName(giza) }), 'Pyramids of Giza, coming soon');
  // Giving a place a world is all it takes: the world now lives there.
  const home = regionOfWorld('coral-cove').id;
  const sydney = findPlace('sydney-harbour')!;
  const before = sydney.worlds.length;
  sydney.worlds.push('coral-cove');
  try {
    assert.equal(regionOfWorld('coral-cove').id, 'sydney-harbour');
    assert.equal(findRegion('sydney-harbour')!.worlds.length, before + 1);
  } finally {
    sydney.worlds.pop();
  }
  assert.equal(regionOfWorld('coral-cove').id, home);
});

test('every famous place is playable: one registered world that lives there', () => {
  const ids = new Set(WORLDS.map((w) => w.id));
  for (const p of PLACES) {
    assert.equal(p.worlds.length, 1, `${p.id} has one world`);
    assert.ok(ids.has(p.worlds[0]), `${p.id} world ${p.worlds[0]} is registered`);
    assert.equal(regionOfWorld(p.worlds[0]).id, p.id);
    assert.equal(WORLDS.find((w) => w.id === p.worlds[0])!.levels.length, 3);
  }
});
