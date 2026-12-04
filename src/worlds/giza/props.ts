/**
 * Pyramids of Giza — desert, Nile & pyramid props.
 *
 * Stepping into the Giza postcard: three great pyramids on golden sand, drawn soft and pastel,
 * rolling dunes, date palms around an oasis, the green banks of the Nile with tall papyrus,
 * wading ibis and feluccas with tall triangle sails, a little fruit stall with dates and oranges,
 * patterned rugs and cushions, tea trays, glowing glass lanterns, a telescope, shooting stars and
 * a gentle evening light show that tints the pyramids pink, teal, lilac or gold.
 *
 * Same rules as every Little Wonder world: soft pastels, plum-tinted outlines (`darken()` of the
 * fill colour), light from the upper left, every function returns SVG markup drawn around an
 * anchor (usually the ground or waterline point) and every bit a level may want to change is a
 * parameter. Include `gizaDefs()` once per picture (it already includes `savannaDefs()`, so the
 * Savanna Safari sun, moon, stars, balloons and the visiting cast can be used too).
 *
 * Times of day: background helpers take `time: 'morning' | 'day' | 'golden' | 'night'`. Props
 * are drawn in daylight colours; for night pictures draw the night layers, then a light
 * `nightVeil()`, then props and the cast on top (lanterns keep their glow).
 */
import {
  P,
  circle,
  cloud,
  darken,
  defs,
  ellipse,
  face,
  g,
  lighten,
  linear,
  mix,
  n,
  path,
  polar,
  radial,
  range,
  rect,
  rng,
  shine,
  sparkle,
  star,
  stroke,
  url,
} from "../../art/kit.ts";
import type { Mood } from "../../art/kit.ts";
import {
  savannaDefs,
  SV,
  bunting,
  fruit,
  gshadow,
  hotAirBalloon,
  moon,
  patternRect,
  place,
  pot,
  softGlow,
  songbird,
  stars,
  streakCloud,
  sun,
  toScene,
  waterLily,
  grassTuft,
  boulder,
} from "../savanna-safari/props.ts";
import type { Pattern } from "../savanna-safari/props.ts";

export {
  place,
  cloud,
  sparkle,
  P,
  sun,
  moon,
  stars,
  streakCloud,
  softGlow,
  gshadow,
  hotAirBalloon,
  fruit,
  pot,
  bunting,
  patternRect,
  songbird,
  toScene,
  waterLily,
  grassTuft,
  boulder,
};
export type { Pattern };

/* ------------------------------------------------------------------ palette */

/** Giza tones: golden sand, warm limestone, the turquoise Nile, fresh palm and papyrus greens. */
export const GZ = {
  sand: "#FCE3AE",
  sandLight: "#FFF2D2",
  sandMid: "#F7D394",
  sandDeep: "#EDBD7A",
  sandLine: "#C9935C",
  stone: "#FFE3AA",
  stoneShade: "#F3BD80",
  stoneLine: "#B9825A",
  gold: "#FFD66B",
  goldDeep: "#E5A83A",
  nile: "#97DDE2",
  nileDeep: "#62C0D4",
  nileLine: "#4A9DBA",
  foam: "#F2FFFD",
  field: "#BDE59A",
  fieldDeep: "#8FCB7E",
  fieldLine: "#5E9C63",
  leaf: "#9ED98C",
  leafLight: "#C9EDB0",
  leafDeep: "#6EBC79",
  leafLine: "#4A8E5E",
  trunk: "#DDAE80",
  trunkDeep: "#BE8A60",
  trunkLine: "#8C5E40",
  date: "#E07A52",
  dateDeep: "#B5553D",
  papyrus: "#A9DE8E",
  wood: "#E6B78C",
  woodDeep: "#C08A62",
  woodLine: "#8A5A3E",
  brass: "#F6CE7A",
  brassLine: "#B98A3E",
  coral: "#FF8F7A",
  marigold: "#FFC35C",
  teal: "#6FCDBB",
  lapis: "#86A8FF",
  violet: "#A98BFF",
  pink: "#FF9DC0",
  mint: "#86DDB0",
  lamp: "#FFE9A0",
  glow: "#FFE7A0",
  /** Bright pastel accents for blankets, sails, rugs and lanterns (distinct at a glance). */
  brights: [
    "#FF8F7A",
    "#FFC35C",
    "#6FCDBB",
    "#A98BFF",
    "#FF9DC0",
    "#86A8FF",
  ] as string[],
} as const;

export type GTime = "morning" | "day" | "golden" | "night";

const SKY: Record<GTime, string> = {
  morning: "gzSkyMorning",
  day: "gzSkyDay",
  golden: "gzSkyGolden",
  night: "gzSkyNight",
};
const SAND: Record<GTime, string> = {
  morning: "gzSand",
  day: "gzSand",
  golden: "gzSandGolden",
  night: "gzSandNight",
};
const SAND_LINE: Record<GTime, string> = {
  morning: "#E3B67A",
  day: "#E3B67A",
  golden: "#E19A6E",
  night: "#5E58A0",
};
const NILE: Record<GTime, string> = {
  morning: "gzNile",
  day: "gzNile",
  golden: "gzNileGolden",
  night: "gzNileNight",
};

/* ------------------------------------------------------------------ gradients */

/** Giza gradients (ids prefixed `gz`) plus the Savanna Safari set. Include once per picture. */
export function gizaDefs(): string {
  return (
    savannaDefs() +
    linear("gzSkyMorning", [
      [0, "#A6D6FF"],
      [0.5, "#D6EEFF"],
      [0.82, "#FFEAD6"],
      [1, "#FFE0C2"],
    ]) +
    linear("gzSkyDay", [
      [0, "#98D0FF"],
      [0.55, "#CDEBFF"],
      [0.86, "#FFF3DC"],
      [1, "#FFEBC8"],
    ]) +
    linear("gzSkyGolden", [
      [0, "#9DC6F2"],
      [0.4, "#FFD8C6"],
      [0.78, "#FFC89C"],
      [1, "#FFE2AA"],
    ]) +
    linear("gzSkyNight", [
      [0, "#2C3488"],
      [0.55, "#4A4DA6"],
      [0.88, "#7F68BA"],
      [1, "#A57BC0"],
    ]) +
    linear("gzSand", [
      [0, "#FFEDC4"],
      [0.4, "#FCDDA2"],
      [1, "#F4C682"],
    ]) +
    linear("gzSandGolden", [
      [0, "#FFE2B2"],
      [0.5, "#FBCB92"],
      [1, "#F1B07C"],
    ]) +
    linear("gzSandNight", [
      [0, "#9188CC"],
      [1, "#6B63AC"],
    ]) +
    linear("gzNile", [
      [0, "#C2F2EE"],
      [0.5, "#97DDE2"],
      [1, "#70C8DA"],
    ]) +
    linear("gzNileGolden", [
      [0, "#FFE6CF"],
      [0.45, "#BDE6E2"],
      [1, "#86CADB"],
    ]) +
    linear("gzNileNight", [
      [0, "#8590D8"],
      [1, "#5359AE"],
    ]) +
    radial("gzPool", [
      [0, "#D8FAF6"],
      [0.6, "#A2E4E6"],
      [1, "#74CADB"],
    ]) +
    linear("gzSheen", [
      [0, "#FFFFFF", 0.5],
      [0.55, "#FFFFFF", 0.12],
      [1, "#FFFFFF", 0],
    ]) +
    linear("gzBeamPink", [
      [0, "#FFB8DA", 0],
      [1, "#FFB8DA", 0.55],
    ]) +
    linear("gzBeamTeal", [
      [0, "#9DF2E2", 0],
      [1, "#9DF2E2", 0.55],
    ]) +
    linear("gzBeamLilac", [
      [0, "#CDB8FF", 0],
      [1, "#CDB8FF", 0.55],
    ]) +
    linear("gzBeamGold", [
      [0, "#FFE6A0", 0],
      [1, "#FFE6A0", 0.6],
    ])
  );
}

/** Wrap defs for a sticker or badge that uses this world's gradients. */
export const gizaSheet = (): string => defs(gizaDefs());

/* ------------------------------------------------------------------ small helpers */

const clamp = (v: number, lo: number, hi: number): number =>
  Math.max(lo, Math.min(hi, v));

/** Gentle wavy edge from x0 to x1 around y. Returns path commands starting with M. */
function wavyEdge(
  x0: number,
  x1: number,
  y: number,
  amp: number,
  seed: number,
  seg = 6,
): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  let d = `M${n(x0)} ${n(y + (r() - 0.5) * amp)}`;
  for (let i = 0; i < seg; i++) {
    const cx = x0 + step * (i + 0.5);
    const ex = x0 + step * (i + 1);
    d += `Q${n(cx)} ${n(y + (r() - 0.5) * amp * 2)} ${n(ex)} ${n(y + (r() - 0.5) * amp)}`;
  }
  return d;
}

/** The same edge traced backwards (x1 → x0), as path commands starting with L. */
function wavyEdgeBack(
  x0: number,
  x1: number,
  y: number,
  amp: number,
  seed: number,
  seg = 6,
): string {
  const r = rng(seed);
  const step = (x1 - x0) / seg;
  const pts: number[] = [y + (r() - 0.5) * amp];
  const ctl: number[] = [];
  for (let i = 0; i < seg; i++) {
    ctl.push(y + (r() - 0.5) * amp * 2);
    pts.push(y + (r() - 0.5) * amp);
  }
  let d = `L${n(x1)} ${n(pts[seg])}`;
  for (let i = seg - 1; i >= 0; i--)
    d += `Q${n(x0 + step * (i + 0.5))} ${n(ctl[i])} ${n(x0 + step * i)} ${n(pts[i])}`;
  return d;
}

/** A cool indigo wash for night pictures: draw it after the background layers, before props and the cast. */
export const nightVeil = (
  o: { w?: number; h?: number; color?: string; opacity?: number } = {},
): string =>
  rect(0, 0, o.w ?? 800, o.h ?? 600, 0, o.color ?? "#2F2E80", {
    opacity: o.opacity ?? 0.18,
  });

/** A warm see-through wash for golden-hour pictures. */
export const warmVeil = (
  o: { w?: number; h?: number; color?: string; opacity?: number } = {},
): string =>
  rect(0, 0, o.w ?? 800, o.h ?? 600, 0, o.color ?? "#FF9A6A", {
    opacity: o.opacity ?? 0.08,
  });

/* ------------------------------------------------------------------ sky & far desert */

/** Full-picture sky for a time of day. */
export function desertSky(
  time: GTime = "day",
  o: { w?: number; h?: number } = {},
): string {
  return rect(0, 0, o.w ?? 800, o.h ?? 600, 0, url(SKY[time]));
}

const DUNE_FAR: Record<GTime, [string, string]> = {
  morning: ["#FCE2BE", "#F4C9A0"],
  day: ["#FBE4B6", "#F2CD96"],
  golden: ["#FFD8AA", "#F2B58C"],
  night: ["#7D77C1", "#6862B0"],
};

/**
 * A row of soft far-away dunes whose feet are on `base` (no outlines). Each dune has a sunny
 * windward side and a shaded lee side. `layer` 0 = farthest (paler).
 */
export function farDunes(
  base: number,
  o: {
    w?: number;
    time?: GTime;
    seed?: number;
    height?: number;
    count?: number;
    layer?: number;
    x?: number;
  } = {},
): string {
  const w = o.w ?? 800;
  const x0 = o.x ?? -40;
  const time = o.time ?? "day";
  const [c0, c1] = DUNE_FAR[time];
  const pale = (o.layer ?? 1) === 0 ? 0.35 : 0;
  const fill =
    time === "night" ? mix(c0, "#9C94D8", pale) : mix(c0, "#FFFFFF", pale);
  const shade =
    time === "night" ? mix(c1, "#9C94D8", pale) : mix(c1, "#FFFFFF", pale);
  const k = o.count ?? Math.max(3, Math.round(w / 220));
  const hh = o.height ?? 60;
  const r = rng(o.seed ?? 6);
  const span = (w + 80) / k;
  let s = "";
  for (let i = 0; i < k; i++) {
    const a = x0 + i * span - span * 0.25;
    const wd = span * (1.4 + r() * 0.4);
    const b = a + wd;
    const top = base - hh * (0.6 + r() * 0.4);
    const cx = a + wd * (0.5 + r() * 0.12);
    const d = `M${n(a)} ${n(base + 2)}C${n(a + wd * 0.3)} ${n(base)} ${n(cx - wd * 0.22)} ${n(top)} ${n(cx)} ${n(top)}C${n(cx + wd * 0.1)} ${n(top)} ${n(b - wd * 0.2)} ${n(base)} ${n(b)} ${n(base + 2)}Z`;
    s += path(d, fill);
    s += path(
      `M${n(cx)} ${n(top)}C${n(cx + wd * 0.1)} ${n(top)} ${n(b - wd * 0.2)} ${n(base)} ${n(b)} ${n(base + 2)}L${n(cx + wd * 0.08)} ${n(base + 2)}Q${n(cx + wd * 0.02)} ${n(base - (base - top) * 0.45)} ${n(cx)} ${n(top)}Z`,
      shade,
    );
    s += path(
      `M${n(cx - wd * 0.16)} ${n(top + (base - top) * 0.22)}Q${n(cx - wd * 0.07)} ${n(top + 2)} ${n(cx)} ${n(top)}`,
      "none",
      { ...stroke(time === "night" ? "#A9A2E0" : "#FFFFFF", 3), opacity: 0.6 },
    );
  }
  return s;
}

export interface SandOpts {
  w?: number;
  /** Bottom of the picture. */
  h?: number;
  time?: GTime;
  /** How hilly the top edge is. */
  wave?: number;
  seed?: number;
  /** Number of little ripple marks (default ≈ w / 40). 0 for none. */
  ripples?: number;
  fill?: string;
  line?: string;
}

/** Golden sand from a wavy top edge around y down to the bottom, with wind ripples and tiny pebbles. */
export function sandGround(y: number, o: SandOpts = {}): string {
  const w = o.w ?? 800;
  const h = o.h ?? 600;
  const time = o.time ?? "day";
  const seed = o.seed ?? 7;
  const edge = wavyEdge(
    -10,
    w + 10,
    y,
    o.wave ?? 10,
    seed,
    Math.max(4, Math.round(w / 160)),
  );
  const line = o.line ?? SAND_LINE[time];
  let s = path(`${edge}V${h + 10}H-10Z`, o.fill ?? url(SAND[time]));
  s += path(edge, "none", {
    ...stroke("#FFFFFF", 6),
    opacity: time === "night" ? 0.15 : 0.45,
    transform: "translate(0 4)",
  });
  s += path(edge, "none", { ...stroke(line, 3.4), opacity: 0.75 });
  const r = rng(seed + 2);
  const count = o.ripples ?? Math.round(w / 40);
  const mark = time === "night" ? "#5E58A0" : mix(line, P.ink, 0.08);
  let d = "";
  for (let i = 0; i < count; i++) {
    const yy = y + 20 + r() * (h - y - 26);
    const k = 0.6 + ((yy - y) / Math.max(1, h - y)) * 0.9;
    const xx = r() * w;
    const len = (14 + r() * 12) * k;
    d += `M${n(xx - len)} ${n(yy)}Q${n(xx - len / 2)} ${n(yy - 5 * k)} ${n(xx)} ${n(yy)}T${n(xx + len)} ${n(yy)}`;
  }
  s += path(d, "none", { ...stroke(mark, 2.2), opacity: 0.4 });
  for (let i = 0; i < Math.round(w / 70); i++)
    s += ellipse(
      r() * w,
      y + 28 + r() * (h - y - 36),
      2.4 + r() * 2.2,
      1.6 + r() * 1.2,
      time === "night" ? "#A49CDA" : "#FFF8E6",
      { opacity: 0.85 },
    );
  return s;
}

/**
 * A foreground dune / sand bank with a sunny side and a shaded lee side, foot centre (x, base),
 * `w` wide and `h` tall. Good for framing corners and for characters to stand on.
 */
export function sandMound(
  x: number,
  base: number,
  w: number,
  h: number,
  o: {
    time?: GTime;
    flip?: boolean;
    ripples?: boolean;
    outline?: boolean;
  } = {},
): string {
  const time = o.time ?? "day";
  const fill =
    time === "night" ? "#8F87CA" : time === "golden" ? "#FFD6A2" : "#FCE0A6";
  const shade =
    time === "night" ? "#7770B8" : time === "golden" ? "#F2B386" : "#F1C68A";
  const ln =
    time === "night" ? "#5E58A0" : time === "golden" ? "#D98E64" : GZ.sandLine;
  const hw = w / 2;
  const d = `M${-hw} 4C${-hw * 0.6} 2 ${-hw * 0.3} ${-h} ${hw * 0.08} ${-h}C${hw * 0.3} ${-h} ${hw * 0.6} 0 ${hw} 4Z`;
  let a = path(d, fill);
  a += path(
    `M${hw * 0.08} ${-h}C${hw * 0.3} ${-h} ${hw * 0.6} 0 ${hw} 4H${hw * 0.2}Q${hw * 0.12} ${-h * 0.5} ${hw * 0.08} ${-h}Z`,
    shade,
  );
  if (o.ripples !== false)
    a += path(
      `M${-hw * 0.5} ${-h * 0.3}q${hw * 0.12} -6 ${hw * 0.24} 0M${-hw * 0.2} ${-h * 0.6}q${hw * 0.1} -5 ${hw * 0.2} 0M${-hw * 0.1} ${-h * 0.15}q${hw * 0.12} -6 ${hw * 0.24} 0`,
      "none",
      { ...stroke(ln, 2.2), opacity: 0.4 },
    );
  a += path(
    `M${-hw * 0.4} ${-h * 0.55}Q${-hw * 0.15} ${-h * 0.96} ${hw * 0.06} ${-h * 0.98}`,
    "none",
    { ...stroke("#FFFFFF", 4), opacity: time === "night" ? 0.25 : 0.6 },
  );
  if (o.outline !== false)
    a += path(
      `M${-hw} 4C${-hw * 0.6} 2 ${-hw * 0.3} ${-h} ${hw * 0.08} ${-h}C${hw * 0.3} ${-h} ${hw * 0.6} 0 ${hw} 4`,
      "none",
      { ...stroke(ln, 3.4), opacity: 0.8 },
    );
  return place(a, x, base, 1, !!o.flip);
}

/* ------------------------------------------------------------------ the pyramids */

const PYR: Record<
  GTime,
  {
    lit: string;
    shade: string;
    line: string;
    casing: string;
    casingShade: string;
  }
> = {
  morning: {
    lit: "#FFE4B8",
    shade: "#F2BB90",
    line: "#B98060",
    casing: "#FFF6E8",
    casingShade: "#FAD9BC",
  },
  day: {
    lit: "#FFE3AA",
    shade: "#F3BD80",
    line: "#B9825A",
    casing: "#FFF6E2",
    casingShade: "#FADBB0",
  },
  golden: {
    lit: "#FFD9A2",
    shade: "#EFA87E",
    line: "#B47252",
    casing: "#FFEED6",
    casingShade: "#F7CBA6",
  },
  night: {
    lit: "#ADA2E0",
    shade: "#8A7ECB",
    line: "#544A98",
    casing: "#C9C0F0",
    casingShade: "#A398DC",
  },
};

export interface PyramidOpts {
  time?: GTime;
  /** Light-show tint mixed into both faces, or false. */
  tint?: string | false;
  /** How strong the tint is (0–1). Default 0.45. */
  tintAmount?: number;
  /** Number of stone courses (horizontal lines). Default ≈ h / 16. */
  courses?: number;
  /** Smooth casing stones left at the top, as a fraction of the height (Khafre's cap ≈ 0.2), or 0. */
  cap?: number;
  /** Gleaming gold tip, as a fraction of the height (≈ 0.12), or 0. */
  gold?: number;
  /** Where the corner ridge meets the ground, as a fraction of w right of the centre. Default 0.16. */
  ridge?: number;
  /** A little doorway on the sunny face. */
  door?: boolean;
  seed?: number;
  /** Far away: no outline and paler colours. */
  far?: boolean;
  /** Outline width override. */
  width?: number;
}

/**
 * One great pyramid, recognisable by its silhouette: base centre (x, base), `w` wide, `h` tall.
 * The sunny face is on the left (light from the upper left), the shaded face on the right of
 * the corner ridge. Stone courses, a few block joints and an optional casing cap or gold tip.
 */
export function pyramid(
  x: number,
  base: number,
  w: number,
  h: number,
  o: PyramidOpts = {},
): string {
  const time = o.time ?? "day";
  const pal = PYR[time];
  const ta = o.tintAmount ?? 0.45;
  let lit = o.tint ? mix(pal.lit, o.tint, ta) : pal.lit;
  let shade = o.tint ? mix(pal.shade, o.tint, ta * 0.85) : pal.shade;
  let casing = o.tint ? mix(pal.casing, o.tint, ta * 0.7) : pal.casing;
  let casingShade = o.tint
    ? mix(pal.casingShade, o.tint, ta * 0.7)
    : pal.casingShade;
  if (o.far) {
    const haze = time === "night" ? "#8E86CC" : "#FFF4E4";
    lit = mix(lit, haze, 0.3);
    shade = mix(shade, haze, 0.3);
    casing = mix(casing, haze, 0.3);
    casingShade = mix(casingShade, haze, 0.3);
  }
  const line = o.tint ? mix(pal.line, darken(o.tint, 0.5), 0.3) : pal.line;
  const L: [number, number] = [x - w / 2, base];
  const R: [number, number] = [x + w / 2, base];
  const A: [number, number] = [x, base - h];
  const F: [number, number] = [
    x + w * (o.ridge ?? 0.16),
    base + Math.min(4, h * 0.02),
  ];
  const xl = (y: number) => L[0] + (A[0] - L[0]) * ((base - y) / h);
  const xr = (y: number) => R[0] + (A[0] - R[0]) * ((base - y) / h);
  const xf = (y: number) => F[0] + (A[0] - F[0]) * ((F[1] - y) / (F[1] - A[1]));
  const pt = (p: [number, number]) => `${n(p[0])} ${n(p[1])}`;
  let s = "";
  s += path(`M${pt(L)}L${pt(A)}L${pt(F)}Z`, lit);
  s += path(`M${pt(A)}L${pt(R)}L${pt(F)}Z`, shade);
  // stone courses and block joints
  const k = o.courses ?? clamp(Math.round(h / 16), 3, 14);
  const sw = clamp(h / 100, 1.1, 2.6);
  const r = rng(o.seed ?? 3);
  const topLimit = o.cap
    ? base - h * (1 - o.cap) + 2
    : o.gold
      ? base - h * (1 - o.gold) + 2
      : base - h * 0.92;
  let dl = "";
  let ds = "";
  let dj = "";
  let prev = base;
  for (let i = 1; i <= k; i++) {
    const y = base - (h * i) / (k + 1);
    if (y < topLimit) break;
    dl += `M${n(xl(y) + 1)} ${n(y)}L${n(xf(y))} ${n(y)}`;
    ds += `M${n(xf(y))} ${n(y)}L${n(xr(y) - 1)} ${n(y)}`;
    const ym = (y + prev) / 2;
    const span = xf(ym) - xl(ym);
    const joints = span > 60 ? 2 : span > 26 ? 1 : 0;
    for (let j = 0; j < joints; j++) {
      const jx = xl(ym) + span * ((j + 0.35 + r() * 0.3) / (joints + 0.4));
      dj += `M${n(jx)} ${n(prev - 1.5)}L${n(jx)} ${n(y + 1.5)}`;
    }
    prev = y;
  }
  if (dl)
    s += path(dl, "none", { ...stroke(darken(lit, 0.13), sw), opacity: 0.75 });
  if (ds)
    s += path(ds, "none", { ...stroke(darken(shade, 0.12), sw), opacity: 0.7 });
  if (dj)
    s += path(dj, "none", {
      ...stroke(darken(lit, 0.12), sw * 0.85),
      opacity: 0.55,
    });
  // smooth casing cap (Khafre)
  if (o.cap) {
    const yc = base - h * (1 - o.cap);
    const zig = (x0: number, x1: number) => {
      let d = "";
      const steps = 4;
      for (let i = 1; i <= steps; i++)
        d += `L${n(x1 + ((x0 - x1) * i) / steps)} ${n(yc + (i % 2 ? h * 0.025 : -h * 0.01))}`;
      return d;
    };
    s += path(
      `M${n(xl(yc))} ${n(yc)}L${pt(A)}L${n(xf(yc))} ${n(yc)}${zig(xl(yc), xf(yc))}Z`,
      casing,
    );
    s += path(
      `M${pt(A)}L${n(xr(yc))} ${n(yc)}${zig(xf(yc), xr(yc))}Z`,
      casingShade,
    );
  }
  // gleaming gold tip
  if (o.gold) {
    const yg = base - h * (1 - o.gold);
    s += path(
      `M${n(xl(yg))} ${n(yg)}L${pt(A)}L${n(xf(yg))} ${n(yg)}Z`,
      GZ.gold,
    );
    s += path(
      `M${pt(A)}L${n(xr(yg))} ${n(yg)}L${n(xf(yg))} ${n(yg)}Z`,
      "#F2B24A",
    );
    s += path(
      `M${n(xl(yg))} ${n(yg)}H${n(xr(yg))}`,
      "none",
      stroke(GZ.goldDeep, sw * 1.2),
    );
  }
  // soft sheen on the sunny face
  s += path(`M${pt(L)}L${pt(A)}L${pt(F)}Z`, url("gzSheen"), { opacity: 0.55 });
  if (o.door) {
    const dx = x - w * 0.07;
    const dy = base - h * 0.2;
    const dw = Math.max(6, w * 0.045);
    const dh = Math.max(8, h * 0.07);
    s += path(
      `M${n(dx - dw / 2)} ${n(dy + dh / 2)}V${n(dy - dh * 0.1)}L${n(dx)} ${n(dy - dh / 2)}L${n(dx + dw / 2)} ${n(dy - dh * 0.1)}V${n(dy + dh / 2)}Z`,
      darken(lit, 0.32),
      stroke(darken(lit, 0.45), sw),
    );
  }
  if (!o.far) {
    const ow = o.width ?? clamp(h / 48, 2, 4.2);
    s += path(
      `M${n(A[0] - 1)} ${n(A[1] + 8)}L${n(A[0] + (L[0] - A[0]) * 0.42)} ${n(A[1] + h * 0.42)}`,
      "none",
      { ...stroke("#FFFFFF", ow * 1.1), opacity: 0.55 },
    );
    s += path(`M${pt(A)}L${pt(F)}`, "none", {
      ...stroke(line, ow * 0.7),
      opacity: 0.75,
    });
    s += path(
      `M${pt(L)}L${pt(A)}L${pt(R)}L${pt(F)}Z`,
      "none",
      stroke(line, ow),
    );
  } else {
    s += path(`M${pt(A)}L${pt(F)}`, "none", {
      ...stroke(darken(shade, 0.1), 1.6),
      opacity: 0.5,
    });
  }
  if (o.gold)
    s += sparkle(A[0] + 2, A[1] + h * 0.05, Math.max(5, h * 0.05), "#FFFFFF");
  return s;
}

export interface TrioOpts {
  time?: GTime;
  /** Light-show tints for [big, middle, small], or false. */
  tints?: Array<string | false>;
  tintAmount?: number;
  /** Gold tip on the big pyramid. */
  gold?: boolean;
  /** Little queens' pyramids beside the small one (0–3). Default 3. */
  queens?: number;
  far?: boolean;
  door?: boolean;
}

/**
 * The three great pyramids of Giza as seen from the desert: the big one (left/centre), the
 * middle one with its smooth cap behind it on the right, the small one in front further right
 * and a row of tiny queens' pyramids. (x, base) = foot of the big one; ≈ 700 wide × 200 tall at s = 1.
 */
export function gizaPyramids(
  x: number,
  base: number,
  s: number,
  o: TrioOpts = {},
): string {
  const t = o.time ?? "day";
  const tints = o.tints ?? [false, false, false];
  const ta = o.tintAmount;
  let a = "";
  a += pyramid(220, -12, 270, 184, {
    time: t,
    cap: 0.2,
    tint: tints[1],
    tintAmount: ta,
    seed: 5,
    far: o.far,
  });
  a += pyramid(0, 0, 300, 196, {
    time: t,
    gold: o.gold ? 0.11 : 0,
    tint: tints[0],
    tintAmount: ta,
    seed: 2,
    door: o.door,
    far: o.far,
  });
  a += pyramid(400, 6, 150, 98, {
    time: t,
    tint: tints[2],
    tintAmount: ta,
    seed: 8,
    courses: 6,
    far: o.far,
  });
  const q = clamp(o.queens ?? 3, 0, 3);
  for (let i = 0; i < q; i++)
    a += pyramid(500 + i * 46, 10, 50 - i * 6, 32 - i * 4, {
      time: t,
      tint: tints[2],
      tintAmount: ta,
      courses: 2,
      seed: 9 + i,
      far: o.far,
      width: 2,
    });
  return place(a, x, base, s);
}

/** Apex points of the trio (big, middle, small) in scene coords. Same args as gizaPyramids(). */
export function trioApexes(
  x: number,
  base: number,
  s: number,
): Array<[number, number]> {
  return [
    [x + 0 * s, base - 196 * s],
    [x + 220 * s, base - 196 * s],
    [x + 400 * s, base - 92 * s],
  ];
}

/** Soft coloured light-show beam from the ground (x, base) up into the sky. */
export type BeamColor = "pink" | "teal" | "lilac" | "gold";
const BEAM: Record<BeamColor, string> = {
  pink: "gzBeamPink",
  teal: "gzBeamTeal",
  lilac: "gzBeamLilac",
  gold: "gzBeamGold",
};
export function lightBeam(
  x: number,
  base: number,
  o: {
    color?: BeamColor;
    angle?: number;
    len?: number;
    w?: number;
    opacity?: number;
  } = {},
): string {
  const len = o.len ?? 320;
  const w = o.w ?? 70;
  const a = path(
    `M-5 0L${-w / 2} ${-len}Q0 ${-len - w * 0.18} ${w / 2} ${-len}L5 0Z`,
    url(BEAM[o.color ?? "pink"]),
    { opacity: o.opacity ?? 0.9 },
  );
  return place(a, x, base, 1, false, o.angle ?? 0);
}

/* ------------------------------------------------------------------ palms & oasis */

/** A feathery palm frond from (cx, cy) at angle `ang` (deg, 0 = right), as one serrated leaf. */
function frond(
  cx: number,
  cy: number,
  ang: number,
  len: number,
  wid: number,
  arch: number,
  fill: string,
  line: string,
): string {
  const dx = Math.cos((ang * Math.PI) / 180);
  const dy = Math.sin((ang * Math.PI) / 180);
  const tx = cx + dx * len;
  const ty = cy + dy * len + arch * 0.9;
  const kx = cx + dx * len * 0.5;
  const ky = cy + dy * len * 0.5 - arch;
  const B = (t: number): [number, number] => [
    (1 - t) * (1 - t) * cx + 2 * t * (1 - t) * kx + t * t * tx,
    (1 - t) * (1 - t) * cy + 2 * t * (1 - t) * ky + t * t * ty,
  ];
  const T = (t: number): [number, number] => {
    const vx = 2 * (1 - t) * (kx - cx) + 2 * t * (tx - kx);
    const vy = 2 * (1 - t) * (ky - cy) + 2 * t * (ty - ky);
    const l = Math.hypot(vx, vy) || 1;
    return [vx / l, vy / l];
  };
  const N = 12;
  const up: string[] = [];
  const dn: string[] = [];
  for (let i = 1; i < N; i++) {
    const t = i / N;
    const [bx, by] = B(t);
    const [vx, vy] = T(t);
    const nx = -vy;
    const ny = vx;
    const prof =
      Math.sin(Math.PI * Math.pow(t, 0.75)) * wid * (i % 2 ? 1 : 0.55);
    const lean = i % 2 ? wid * 0.45 : 0;
    up.push(
      `${n(bx + nx * prof + vx * lean)} ${n(by + ny * prof + vy * lean)}`,
    );
    dn.push(
      `${n(bx - nx * prof + vx * lean)} ${n(by - ny * prof + vy * lean)}`,
    );
  }
  const d = `M${n(cx)} ${n(cy)}L${up.join("L")}L${n(tx)} ${n(ty)}L${dn.reverse().join("L")}Z`;
  return (
    path(d, fill, stroke(line, 2.4)) +
    path(`M${n(cx)} ${n(cy)}Q${n(kx)} ${n(ky)} ${n(tx)} ${n(ty)}`, "none", {
      ...stroke(line, 1.8),
      opacity: 0.55,
    })
  );
}

/** Date-cluster centres (local coords) under the crown. */
const PALM_DATES: Array<[number, number]> = [
  [-14, 14],
  [14, 16],
  [0, 22],
];

export interface PalmOpts {
  /** Sideways lean of the crown (local units). */
  lean?: number;
  /** Hanging bunches of dates (0–3). */
  dates?: number;
  dateColor?: string;
  leaf?: string;
  flip?: boolean;
  time?: GTime;
}

/** A date palm on (x, base), `h` tall to the crown. ≈ h × 1.1 wide with its fronds. */
export function datePalm(
  x: number,
  base: number,
  h: number,
  o: PalmOpts = {},
): string {
  const k = h / 200;
  const lean = (o.lean ?? 20) / k;
  const leaf = o.leaf ?? GZ.leaf;
  const ll = darken(leaf, 0.4);
  const back = darken(leaf, 0.12);
  const trunk = GZ.trunk;
  const tl = GZ.trunkLine;
  const H = 200;
  const cx = lean;
  const cy = -H;
  let a = gshadow(0, 0, 34, 6, 0.14);
  // back fronds
  for (const [ang, len, arch] of [
    [-150, 104, 26],
    [-118, 92, 30],
    [-62, 96, 30],
    [-28, 106, 26],
  ] as const)
    a += frond(cx, cy, ang, len, 13, arch, back, ll);
  // trunk: gently curved and tapering, with leaf-base chevrons
  a += path(
    `M-11 2Q${n(lean * 0.2 - 10)} ${n(-H * 0.5)} ${n(cx - 7)} ${n(cy + 4)}L${n(cx + 7)} ${n(cy + 4)}Q${n(lean * 0.2 + 10)} ${n(-H * 0.5)} 11 2Z`,
    trunk,
    stroke(tl, 3.4),
  );
  let chev = "";
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const px =
      (1 - t) * (1 - t) * 0 + 2 * t * (1 - t) * (lean * 0.2) + t * t * cx;
    const py = -H * t + 2;
    const hw = 9 - t * 3;
    chev += `M${n(px - hw)} ${n(py - 4)}L${n(px)} ${n(py + 2)}L${n(px + hw)} ${n(py - 4)}`;
  }
  a += path(chev, "none", { ...stroke(GZ.trunkDeep, 2.4), opacity: 0.8 });
  a += path(
    `M${n(-6)} -10Q${n(lean * 0.2 - 6)} ${n(-H * 0.5)} ${n(cx - 4)} ${n(cy + 20)}`,
    "none",
    { ...stroke("#FFFFFF", 3), opacity: 0.35 },
  );
  // dates
  const dk = clamp(o.dates ?? 0, 0, 3);
  const dc = o.dateColor ?? GZ.date;
  for (let i = 0; i < dk; i++) {
    const [ox, oy] = PALM_DATES[i];
    const bx = cx + ox;
    const by = cy + oy;
    a += path(
      `M${n(cx + ox * 0.3)} ${n(cy + 2)}Q${n(bx)} ${n(by - 10)} ${n(bx)} ${n(by - 6)}`,
      "none",
      stroke(GZ.trunkDeep, 2.6),
    );
    for (const [px, py] of [
      [-6, -3],
      [0, -4],
      [6, -3],
      [-3, 3],
      [3, 3],
      [0, 9],
    ] as const)
      a += ellipse(
        bx + px,
        by + py,
        3.6,
        4.6,
        dc,
        stroke(darken(dc, 0.35), 1.6),
      );
    a += circle(bx - 7, by - 5, 1.2, "#FFFFFF", { opacity: 0.8 });
  }
  // front fronds (drooping)
  for (const [ang, len, arch] of [
    [-176, 100, 10],
    [-92, 70, 26],
    [-6, 102, 10],
    [160, 86, -14],
    [24, 84, -14],
  ] as const)
    a += frond(cx, cy, ang, len, 12, arch, leaf, ll);
  a += circle(cx, cy, 9, darken(leaf, 0.08), stroke(ll, 2.4));
  a += shine(cx - 30, cy - 24, 10, 3, -20, 0.45);
  return place(a, x, base, k, !!o.flip);
}

/** Scene centres of the date bunches of datePalm(x, base, h, { dates, lean, flip }). */
export function datePalmPoints(
  x: number,
  base: number,
  h: number,
  o: Pick<PalmOpts, "dates" | "lean" | "flip"> = {},
): Array<[number, number]> {
  const k = h / 200;
  const lean = (o.lean ?? 20) / k;
  return PALM_DATES.slice(0, clamp(o.dates ?? 0, 0, 3)).map(([ox, oy]) =>
    toScene(x, base, k, o.flip, lean + ox, -200 + oy + 3),
  );
}

/** A little oasis pool centred on (x, y), `w` × `h`, with a sandy rim, glints and lily pads. */
export function oasisPool(
  x: number,
  y: number,
  w: number,
  h: number,
  o: { time?: GTime; lilies?: number; flower?: string } = {},
): string {
  const night = o.time === "night";
  let s = ellipse(
    x,
    y + 3,
    w / 2 + 10,
    h / 2 + 7,
    night ? "#8C84C8" : GZ.sandLight,
    stroke(night ? "#5E58A0" : GZ.sandDeep, 3),
  );
  s += ellipse(
    x,
    y,
    w / 2,
    h / 2,
    night ? url("gzNileNight") : url("gzPool"),
    stroke(night ? "#4A4F9E" : GZ.nileLine, 3),
  );
  s += path(
    `M${n(x - w * 0.3)} ${n(y - h * 0.12)}H${n(x - w * 0.05)}M${n(x + w * 0.05)} ${n(y + h * 0.14)}H${n(x + w * 0.28)}`,
    "none",
    { ...stroke("#FFFFFF", 3), opacity: 0.75 },
  );
  const pads: Array<[number, number, number]> = [
    [x + w * 0.24, y - h * 0.08, 0.5],
    [x - w * 0.26, y + h * 0.16, 0.44],
    [x + w * 0.02, y + h * 0.26, 0.38],
  ];
  pads
    .slice(0, clamp(o.lilies ?? 2, 0, 3))
    .forEach(
      ([px, py, ps], i) =>
        (s += waterLily(px, py, ps, {
          flower: i === 0 ? (o.flower ?? GZ.pink) : false,
          rot: i * 40,
        })),
    );
  return s;
}

/* ------------------------------------------------------------------ the Nile */

/** The Nile across the picture between `top` and `bottom`, with soft shores, wavelets and glints. */
export function nileRiver(
  top: number,
  bottom: number,
  o: { w?: number; time?: GTime; seed?: number; wavelets?: number } = {},
): string {
  const w = o.w ?? 800;
  const time = o.time ?? "day";
  const seed = o.seed ?? 4;
  const seg = Math.max(4, Math.round(w / 180));
  const topEdge = wavyEdge(-10, w + 10, top, 6, seed, seg);
  const botBack = wavyEdgeBack(-10, w + 10, bottom, 10, seed + 1, seg);
  let s = path(`${topEdge}${botBack}Z`, url(NILE[time]));
  const night = time === "night";
  s += path(topEdge, "none", {
    ...stroke(night ? "#4A4F9E" : "#6FB9C9", 3),
    opacity: 0.6,
  });
  const r = rng(seed + 9);
  let d = "";
  const count = o.wavelets ?? Math.round(w / 70);
  for (let i = 0; i < count; i++) {
    const yy = top + 10 + r() * (bottom - top - 22);
    const k = 0.6 + ((yy - top) / Math.max(1, bottom - top)) * 0.7;
    const xx = r() * w;
    d += `M${n(xx - 10 * k)} ${n(yy)}q${n(5 * k)} ${n(-5 * k)} ${n(10 * k)} 0t${n(10 * k)} 0`;
  }
  s += path(d, "none", {
    ...stroke(night ? "#B9C2F2" : "#FFFFFF", 2.6),
    opacity: night ? 0.45 : 0.75,
  });
  return s;
}

/** Lighter wet-sand lip along the near shore of the river (draw after the ground). */
export function shoreLine(
  y: number,
  o: { w?: number; time?: GTime; seed?: number } = {},
): string {
  const w = o.w ?? 800;
  const night = o.time === "night";
  const e = wavyEdge(
    -10,
    w + 10,
    y,
    8,
    o.seed ?? 5,
    Math.max(4, Math.round(w / 180)),
  );
  return (
    path(e, "none", {
      ...stroke(night ? "#B5B0E6" : "#FFF8E6", 8),
      opacity: 0.7,
    }) +
    path(e, "none", {
      ...stroke(night ? "#5E58A0" : "#D9A86E", 3),
      opacity: 0.7,
      transform: "translate(0 5)",
    })
  );
}

const BANK: Record<GTime, [string, string, string]> = {
  morning: ["#C6E8A0", "#A3D68C", "#7FB97A"],
  day: ["#C2E69C", "#9DD488", "#76B677"],
  golden: ["#D6DE98", "#B5CC86", "#8EAE72"],
  night: ["#6F78B6", "#5F68A8", "#535C9C"],
};

/**
 * The green Nile valley strip: fields and tiny far palms, its bottom on `y` (where the water or
 * the sand starts), ≈ `h` tall.
 */
export function farBank(
  y: number,
  o: {
    w?: number;
    h?: number;
    time?: GTime;
    seed?: number;
    palms?: number;
  } = {},
): string {
  const w = o.w ?? 800;
  const hh = o.h ?? 24;
  const time = o.time ?? "day";
  const [c0, c1, c2] = BANK[time];
  const seed = o.seed ?? 3;
  let s = path(
    `${wavyEdge(-10, w + 10, y - hh, 5, seed, Math.max(4, Math.round(w / 200)))}V${n(y + 6)}H-10Z`,
    c0,
  );
  const r = rng(seed + 4);
  let d = "";
  for (let i = 0; i < Math.round(w / 90); i++) {
    const xx = r() * w;
    d += `M${n(xx)} ${n(y - hh * 0.55)}l${n(30 + r() * 30)} ${n(hh * 0.4)}`;
  }
  s += path(d, "none", { ...stroke(c1, 4), opacity: 0.8 });
  // tiny far palms
  const k = o.palms ?? Math.round(w / 70);
  for (let i = 0; i < k; i++) {
    const px = (w / k) * (i + 0.2 + r() * 0.6);
    const ph = hh * (1.1 + r() * 0.8);
    const py = y - hh * 0.4;
    const tx = px + (r() - 0.5) * 6;
    s += path(
      `M${n(px)} ${n(py)}Q${n(px)} ${n(py - ph * 0.6)} ${n(tx)} ${n(py - ph)}`,
      "none",
      stroke(c2, 2.4),
    );
    s += path(
      `M${n(tx)} ${n(py - ph)}q-8 -2 -12 5M${n(tx)} ${n(py - ph)}q8 -2 12 5M${n(tx)} ${n(py - ph)}q-5 -7 -11 -6M${n(tx)} ${n(py - ph)}q5 -7 11 -6`,
      "none",
      stroke(c2, 3),
    );
  }
  return s;
}

/* ------------------------------------------------------------------ boats */

export interface FeluccaOpts {
  hull?: string;
  /** Painted band along the gunwale. */
  band?: string;
  sail?: string;
  /** Number of coloured bands across the sail (0–2). */
  stripes?: number;
  stripeColor?: string;
  /** Little pennant at the top of the yard (colour), or false. */
  pennant?: string | false;
  flip?: boolean;
  /** Someone on board: markup around their ground point (local (0, 0) = the deck, drawn behind the hull side). */
  rider?: string;
  /** Soft reflection in the water. */
  reflection?: boolean;
}

/**
 * A felucca, the Nile sailing boat with a tall triangle sail on a slanted yard. (x, y) is the
 * waterline under the middle of the hull; the bow points right (flip for left). ≈ 165 wide ×
 * 215 tall at s = 1.
 */
export function felucca(
  x: number,
  y: number,
  s: number,
  o: FeluccaOpts = {},
): string {
  const hull = o.hull ?? "#9FD8F2";
  const hl = darken(hull, 0.42);
  const band = o.band ?? GZ.marigold;
  const sail = o.sail ?? "#FFFDF6";
  const sl = mix(sail, P.ink, 0.38);
  let a = "";
  if (o.reflection !== false)
    a += ellipse(4, 8, 80, 8, "#FFFFFF", { opacity: 0.3 });
  // sail: yard edge A–B, back edge A–C, foot C–B
  const A: [number, number] = [-36, -190];
  const B: [number, number] = [74, -36];
  const C: [number, number] = [-40, -26];
  a += path(
    `M${B[0]} ${B[1]}L${A[0]} ${A[1]}Q-60 -108 ${C[0]} ${C[1]}Q12 -18 ${B[0]} ${B[1]}Z`,
    sail,
    stroke(sl, 3.2),
  );
  const k = clamp(o.stripes ?? 0, 0, 2);
  const sc = o.stripeColor ?? GZ.coral;
  const lerp = (
    p: [number, number],
    q: [number, number],
    t: number,
  ): [number, number] => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  for (let i = 0; i < k; i++) {
    const t0 = 0.12 + i * 0.22;
    const t1 = t0 + 0.1;
    const c0 = lerp(C, A, t0);
    const c1 = lerp(C, A, t1);
    const b0 = lerp(B, A, t0);
    const b1 = lerp(B, A, t1);
    a += path(
      `M${n(c0[0] - 2)} ${n(c0[1])}L${n(c1[0] - 3)} ${n(c1[1])}L${n(b1[0])} ${n(b1[1])}L${n(b0[0])} ${n(b0[1])}Z`,
      sc,
      { opacity: 0.95 },
    );
  }
  a += path(
    `M-8 -150Q-14 -90 -16 -30M16 -114Q10 -70 12 -26M40 -80Q38 -54 40 -30`,
    "none",
    { ...stroke(sl, 1.8), opacity: 0.35 },
  );
  a += path(
    `M${B[0]} ${B[1]}L${A[0]} ${A[1]}Q-60 -108 ${C[0]} ${C[1]}Q12 -18 ${B[0]} ${B[1]}Z`,
    "none",
    stroke(sl, 3.2),
  );
  a += path("M-26 -170Q-44 -110 -32 -40", "none", {
    ...stroke("#FFFFFF", 4),
    opacity: 0.55,
  });
  // mast and yard
  a +=
    path("M4 -12L6 -112", "none", stroke(GZ.woodLine, 7)) +
    path("M4 -12L6 -112", "none", stroke(GZ.wood, 3.4));
  a +=
    path(
      `M${B[0] + 6} ${B[1] + 8}L${A[0] - 5} ${A[1] - 8}`,
      "none",
      stroke(GZ.woodLine, 7),
    ) +
    path(
      `M${B[0] + 6} ${B[1] + 8}L${A[0] - 5} ${A[1] - 8}`,
      "none",
      stroke(GZ.wood, 3.4),
    );
  if (o.pennant !== false) {
    const pc = o.pennant ?? GZ.coral;
    a += path(
      `M${A[0] - 5} ${A[1] - 8}L${A[0] + 22} ${A[1] - 6}L${A[0] - 2} ${A[1] + 4}Z`,
      pc,
      stroke(darken(pc, 0.35), 2.2),
    );
  }
  if (o.rider) a += place(o.rider, -20, -8);
  // hull
  const hd =
    "M-76 -20C-70 0 -48 10 -20 10H34C58 10 78 -2 88 -26C70 -18 50 -16 30 -16H-40C-56 -16 -68 -18 -76 -20Z";
  a += path(hd, hull, stroke(hl, 3.4));
  a += path(
    "M-74 -18C-58 -14 -44 -13 -32 -13H32C50 -13 68 -16 86 -23",
    "none",
    stroke(band, 6),
  );
  a += path("M-58 0H60", "none", { ...stroke("#FFFFFF", 3), opacity: 0.6 });
  a +=
    circle(-40, -4, 3, "#FFFFFF", { opacity: 0.8 }) +
    circle(-24, -2, 3, "#FFFFFF", { opacity: 0.8 }) +
    circle(-8, -2, 3, "#FFFFFF", { opacity: 0.8 });
  a += path(hd, "none", stroke(hl, 3.4));
  a += path("M-60 2Q-40 12 -10 12", "none", {
    ...stroke("#FFFFFF", 3),
    opacity: 0.7,
  });
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ river plants & birds */

/** A clump of papyrus on (x, base): tall stems with green fan-shaped heads. ≈ 90 wide × 150 tall at s = 1. */
export function papyrus(
  x: number,
  base: number,
  s: number,
  o: { stems?: number; color?: string; flip?: boolean } = {},
): string {
  const c = o.color ?? GZ.papyrus;
  const ln = darken(c, 0.42);
  const k = clamp(o.stems ?? 4, 2, 6);
  const tops: Array<[number, number, number]> = [
    [-30, -118, -16],
    [10, -150, 4],
    [36, -112, 18],
    [-8, -136, -6],
    [-48, -92, -26],
    [54, -88, 28],
  ];
  let a = "";
  const order = range(k).sort((p, q) => tops[p][1] - tops[q][1]);
  for (const i of order) {
    const [tx, ty, tilt] = tops[i];
    const bx = (i - k / 2) * 4;
    a +=
      path(
        `M${bx} 2Q${n(bx + tx * 0.3)} ${n(ty * 0.5)} ${tx} ${ty}`,
        "none",
        stroke(ln, 6.4),
      ) +
      path(
        `M${bx} 2Q${n(bx + tx * 0.3)} ${n(ty * 0.5)} ${tx} ${ty}`,
        "none",
        stroke(darken(c, 0.08), 3.2),
      );
    // fan head: a sector with fine rays
    let rays = "";
    let fan = `M${tx} ${ty}`;
    for (let j = 0; j <= 16; j++) {
      const ang = -90 + tilt + (j - 8) * 10;
      const [ex, ey] = polar(tx, ty, j % 2 ? 22 : 29, ang);
      fan += `L${n(ex)} ${n(ey)}`;
      if (j % 2 === 0) {
        const [rx, ry] = polar(tx, ty, 25, ang);
        rays += `M${tx} ${ty}L${n(rx)} ${n(ry)}`;
      }
    }
    a += path(fan + "Z", lighten(c, 0.3), stroke(ln, 2.4));
    a += path(rays, "none", { ...stroke(darken(c, 0.12), 1.8), opacity: 0.8 });
    a += circle(tx, ty, 3.4, darken(c, 0.1), stroke(ln, 1.6));
  }
  a +=
    path(
      "M-16 2Q-20 -14 -26 -20M18 2Q22 -12 30 -16M2 2Q0 -16 4 -22",
      "none",
      stroke(ln, 5),
    ) +
    path(
      "M-16 2Q-20 -14 -26 -20M18 2Q22 -12 30 -16M2 2Q0 -16 4 -22",
      "none",
      stroke(GZ.leafDeep, 2.4),
    );
  return place(a, x, base, s, !!o.flip);
}

export interface IbisOpts {
  /** 'wade' (standing, anchor = feet), 'peck' (beak in the water) or 'fly' (anchor = body centre). */
  pose?: "wade" | "peck" | "fly";
  flip?: boolean;
  /** Head & neck colour. */
  head?: string;
  sleepy?: boolean;
}

/** An ibis, a white wading bird with a dark curved beak, facing right. ≈ 70 wide × 90 tall at s = 1 (wading). */
export function ibis(
  x: number,
  y: number,
  s: number,
  o: IbisOpts = {},
): string {
  const pose = o.pose ?? "wade";
  const head = o.head ?? "#7C6CA0";
  const hl = darken(head, 0.3);
  const bl = "#A797C6";
  const tail = "#BFB2DC";
  let a = "";
  if (pose === "fly") {
    a +=
      path(
        "M-14 -2C-28 -24 -40 -34 -54 -36C-46 -22 -34 -10 -16 4Z",
        "#FFFFFF",
        stroke(bl, 2.4),
      ) +
      path("M-46 -34C-52 -35 -54 -36 -54 -36C-50 -30 -48 -28 -44 -26Z", head);
    a += path("M-30 2L-52 8M-30 4L-50 14", "none", stroke(hl, 2.4));
    a += path(
      "M-30 0C-30 -10 -14 -12 6 -10C20 -8 24 2 14 8C4 12 -26 10 -30 0Z",
      "#FFFFFF",
      stroke(bl, 2.4),
    );
    a +=
      path(
        "M-12 -2C-4 -28 6 -40 22 -44C18 -28 10 -12 0 0Z",
        "#FFFFFF",
        stroke(bl, 2.4),
      ) + path("M14 -42C18 -44 22 -44 22 -44C20 -38 18 -34 16 -32Z", head);
    a +=
      path("M14 -2Q30 -6 38 -8", "none", stroke(hl, 7)) +
      path("M14 -2Q30 -6 38 -8", "none", stroke(head, 4));
    a += circle(40, -9, 6, head, stroke(hl, 1.8));
    a += path("M45 -9C54 -8 60 -2 62 6", "none", stroke(hl, 3.4));
    a += circle(41, -11, 1.8, "#FFFFFF") + circle(41.4, -11, 1, P.ink);
    return place(a, x, y, s, !!o.flip);
  }
  const peck = pose === "peck";
  // legs
  a += path("M-8 -34L-10 -16L-8 0M2 -34L4 -16L2 0", "none", stroke(hl, 3));
  a += path("M-14 0H-2M-4 0H8", "none", stroke(hl, 2.4));
  // tail plumes
  a += path(
    "M-26 -46C-38 -44 -44 -36 -46 -26C-38 -32 -32 -34 -24 -36Z",
    tail,
    stroke(bl, 2.2),
  );
  // body
  a += path(
    "M-28 -46C-28 -60 -10 -64 6 -60C20 -56 24 -44 16 -36C8 -28 -18 -28 -24 -34C-28 -38 -28 -42 -28 -46Z",
    "#FFFFFF",
    stroke(bl, 2.6),
  );
  a += path("M-20 -48Q-4 -42 10 -48", "none", {
    ...stroke(bl, 2),
    opacity: 0.7,
  });
  a += path("M-24 -44C-22 -38 -16 -36 -10 -38", "none", {
    ...stroke(tail, 4),
    opacity: 0.9,
  });
  a += shine(-12, -56, 7, 3, -10, 0.8);
  // neck and head
  if (peck) {
    a +=
      path("M10 -52C24 -50 30 -34 30 -18", "none", stroke(hl, 8)) +
      path("M10 -52C24 -50 30 -34 30 -18", "none", stroke(head, 5));
    a += circle(30, -16, 7, head, stroke(hl, 2));
    a += path("M34 -12C38 -4 38 2 34 8", "none", stroke(hl, 3.6));
    a += path("M24 -18q3 3 6 0", "none", stroke("#FFFFFF", 1.8));
  } else {
    a +=
      path("M10 -54C20 -60 18 -72 22 -80", "none", stroke(hl, 8)) +
      path("M10 -54C20 -60 18 -72 22 -80", "none", stroke(head, 5));
    a += circle(24, -82, 7.5, head, stroke(hl, 2));
    a += path("M30 -82C42 -80 48 -70 50 -58", "none", stroke(hl, 3.8));
    if (o.sleepy) a += path("M22 -84q3 3 6 0", "none", stroke("#FFFFFF", 1.8));
    else a += circle(26, -84, 2.4, "#FFFFFF") + circle(26.6, -84, 1.3, P.ink);
    a += ellipse(25, -78, 2.6, 1.6, P.blush, { opacity: 0.7 });
  }
  return place(a, x, y, s, !!o.flip);
}

/* ------------------------------------------------------------------ market & picnic */

/** Orange slots (local coords, bottom row first) on the stall counter. */
const STALL_ORANGES: Array<[number, number]> = [
  [-74, -76],
  [-54, -76],
  [-34, -76],
  [-64, -94],
  [-44, -94],
  [-54, -112],
];

export interface StallOpts {
  /** Awning stripe colours [a, b]. */
  awning?: [string, string];
  /** Oranges piled on the counter (0–6). */
  oranges?: number;
  /** Bunches of dates hanging from the awning (0–3). */
  dates?: number;
  /** A big slice of watermelon on the counter. */
  melon?: boolean;
  /** Cloth hanging from the counter front: pattern and colours. */
  cloth?: Pattern;
  clothColors?: string[];
  flip?: boolean;
}

/**
 * A little fruit stall on (x, base): a striped scalloped awning on two poles over a wooden
 * counter with oranges, a basket of dates and a melon. ≈ 210 wide × 190 tall at s = 1.
 */
export function fruitStall(
  x: number,
  base: number,
  s: number,
  o: StallOpts = {},
): string {
  const [c1, c2] = o.awning ?? [GZ.coral, "#FFFFFF"];
  const wl = GZ.woodLine;
  let a = gshadow(0, 0, 110, 9, 0.16);
  // poles
  for (const px of [-94, 94])
    a +=
      path(`M${px} 0V-170`, "none", stroke(wl, 9)) +
      path(`M${px} 0V-170`, "none", stroke(GZ.wood, 5));
  // counter + front cloth
  a += rect(-100, -66, 200, 14, 5, GZ.wood, stroke(wl, 3.2));
  a += patternRect(
    -94,
    -52,
    188,
    46,
    o.cloth ?? "zigzag",
    o.clothColors ?? ["#FFF1D6", GZ.teal, GZ.coral],
    { rx: 4, outline: darken("#FFF1D6", 0.4), width: 3 },
  );
  a += path("M-92 -60H92", "none", {
    ...stroke("#FFFFFF", 2.6),
    opacity: 0.55,
  });
  // basket of dates (right)
  const bx = 44;
  a += path(
    `M${bx - 34} -66Q${bx - 34} -92 ${bx} -92Q${bx + 34} -92 ${bx + 34} -66Z`,
    GZ.dateDeep,
    stroke(darken(GZ.dateDeep, 0.3), 2.4),
  );
  for (const [dx, dy] of [
    [-22, -76],
    [-12, -84],
    [-2, -78],
    [8, -86],
    [18, -78],
    [26, -72],
    [-26, -70],
    [0, -70],
    [12, -72],
  ] as const)
    a += ellipse(
      bx + dx,
      dy,
      4,
      5.2,
      GZ.date,
      stroke(darken(GZ.date, 0.35), 1.6),
    );
  a += path(
    `M${bx - 38} -66Q${bx - 36} -54 ${bx} -54Q${bx + 36} -54 ${bx + 38} -66Z`,
    "#F4D493",
    stroke(darken("#F4D493", 0.42), 3),
  );
  a += path(`M${bx - 30} -60H${bx + 30}`, "none", stroke(GZ.teal, 4));
  // melon (centre)
  if (o.melon !== false) a += fruit(-6, -74, 14, "melon");
  // oranges (left pile)
  const ok = clamp(o.oranges ?? 4, 0, 6);
  for (let i = 0; i < ok; i++)
    a += fruit(STALL_ORANGES[i][0], STALL_ORANGES[i][1], 10.5, "orange");
  // awning
  const top = -176;
  const bot = -142;
  const cols = 8;
  const cw = 216 / cols;
  for (let i = 0; i < cols; i++) {
    const x0 = -108 + i * cw;
    const c = i % 2 ? c2 : c1;
    a += path(
      `M${n(x0 + 6)} ${top}H${n(x0 + cw + 6)}L${n(x0 + cw)} ${bot}Q${n(x0 + cw / 2)} ${bot + 14} ${n(x0)} ${bot}Z`,
      c,
    );
  }
  let scal = `M-108 ${bot}`;
  for (let i = 0; i < cols; i++)
    scal += `Q${n(-108 + i * cw + cw / 2)} ${bot + 14} ${n(-108 + (i + 1) * cw)} ${bot}`;
  const al = darken(c1, 0.38);
  a +=
    path(`M-108 ${bot}L-102 ${top}H114L108 ${bot}`, "none", stroke(al, 3.2)) +
    path(scal, "none", stroke(al, 3.2));
  a +=
    path(`M-102 ${top}H114`, "none", stroke(al, 7)) +
    path(`M-102 ${top}H114`, "none", stroke(lighten(c1, 0.3), 3.4));
  // dates hanging from the awning
  const dk = clamp(o.dates ?? 0, 0, 3);
  for (let i = 0; i < dk; i++) {
    const hx = -60 + i * 60;
    a += path(
      `M${hx} ${bot + 6}V${bot + 16}`,
      "none",
      stroke(GZ.trunkDeep, 2.4),
    );
    for (const [px, py] of [
      [-5, 20],
      [0, 19],
      [5, 20],
      [-3, 26],
      [3, 26],
      [0, 32],
    ] as const)
      a += ellipse(
        hx + px,
        bot + py,
        3.4,
        4.4,
        GZ.date,
        stroke(darken(GZ.date, 0.35), 1.4),
      );
  }
  return place(a, x, base, s, !!o.flip);
}

/** Scene centres of the oranges on fruitStall(x, base, s, { oranges }). */
export const stallOrangePoints = (
  x: number,
  base: number,
  s: number,
  count: number,
  flip = false,
): Array<[number, number]> =>
  STALL_ORANGES.slice(0, clamp(count, 0, 6)).map(([lx, ly]) =>
    toScene(x, base, s, flip, lx, ly),
  );

/** A picnic rug centred on (x, y), `w` × `h`, seen a little from above, with fringed ends. colours = [ground, a, b]. */
export function rug(
  x: number,
  y: number,
  w: number,
  h: number,
  o: {
    pattern?: Pattern;
    colors?: string[];
    fringe?: string;
    skew?: number;
  } = {},
): string {
  const colors = o.colors ?? ["#FFE3B8", GZ.coral, GZ.teal];
  const ln = darken(colors[0], 0.42);
  let a = ellipse(0, h / 2 + 4, w / 2 + 8, 8, "#7A4E66", { opacity: 0.12 });
  a += patternRect(-w / 2, -h / 2, w, h, o.pattern ?? "diamonds", colors, {
    rx: 4,
    outline: ln,
    width: 3,
  });
  a += rect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 3, "none", {
    ...stroke(colors[1] ?? ln, 2.6),
    opacity: 0.7,
  });
  const fc = o.fringe ?? colors[1] ?? ln;
  let d = "";
  for (let yy = -h / 2 + 5; yy <= h / 2 - 4; yy += 7)
    d += `M${n(-w / 2)} ${n(yy)}h-8M${n(w / 2)} ${n(yy)}h8`;
  a += path(d, "none", stroke(fc, 3));
  return g(a, {
    transform: `translate(${n(x)} ${n(y)}) skewX(${n(o.skew ?? -14)})`,
  });
}

/** A round floor cushion on (x, base) with a patterned band and corner tassels. ≈ 80 wide × 40 tall at s = 1. */
export function cushion(
  x: number,
  base: number,
  s: number,
  o: { color?: string; band?: string; pattern?: Pattern; tassel?: string } = {},
): string {
  const c = o.color ?? GZ.pink;
  const ln = darken(c, 0.4);
  const band = o.band ?? "#FFFFFF";
  let a = gshadow(0, 0, 40, 5);
  a += path(
    "M-40 -10C-42 -30 -24 -40 0 -40C24 -40 42 -30 40 -10C38 2 20 2 0 2C-20 2 -38 2 -40 -10Z",
    c,
    stroke(ln, 3),
  );
  a += patternRect(
    -36,
    -26,
    72,
    12,
    o.pattern ?? "dots",
    [lighten(c, 0.3), band, darken(c, 0.15)],
    { outline: false },
  );
  a += path("M-38 -26H38M-38 -14H38", "none", {
    ...stroke(ln, 1.8),
    opacity: 0.5,
  });
  a += path(
    "M-40 -10C-42 -30 -24 -40 0 -40C24 -40 42 -30 40 -10C38 2 20 2 0 2C-20 2 -38 2 -40 -10Z",
    "none",
    stroke(ln, 3),
  );
  const tc = o.tassel ?? GZ.marigold;
  a +=
    path("M-40 -12l-6 8M40 -12l6 8", "none", stroke(darken(tc, 0.35), 4)) +
    circle(-46, -4, 3.4, tc, stroke(darken(tc, 0.35), 1.6)) +
    circle(46, -4, 3.4, tc, stroke(darken(tc, 0.35), 1.6));
  a += shine(-20, -30, 9, 4, -10, 0.5);
  return place(a, x, base, s);
}

/** Cup slots (local x) on the tea tray. */
const TRAY_CUPS = [-34, -18, 20, 36];

/** A round brass tray on (x, base) with a teapot and `cups` little glass cups of mint tea. ≈ 100 wide × 70 tall at s = 1. */
export function teaTray(
  x: number,
  base: number,
  s: number,
  o: { cups?: number; pot?: string; steam?: boolean } = {},
): string {
  const pc = o.pot ?? "#D9DEF0";
  const pl = darken(pc, 0.42);
  let a = gshadow(0, 0, 54, 6);
  a += ellipse(0, -6, 52, 12, GZ.brass, stroke(GZ.brassLine, 3));
  a += ellipse(0, -8, 42, 8, lighten(GZ.brass, 0.25));
  // teapot
  a +=
    path("M14 -34Q30 -36 34 -50", "none", stroke(pl, 6)) +
    path("M14 -34Q30 -36 34 -50", "none", stroke(pc, 3));
  a += path("M-14 -26Q-26 -30 -22 -42", "none", stroke(pl, 4));
  a += path(
    "M-16 -12C-20 -30 -14 -44 0 -44C14 -44 20 -30 16 -12Z",
    pc,
    stroke(pl, 3),
  );
  a +=
    path("M-10 -44Q0 -58 10 -44Z", lighten(pc, 0.2), stroke(pl, 2.6)) +
    circle(0, -56, 3, GZ.brass, stroke(GZ.brassLine, 1.6));
  a +=
    path("M-14 -22H14", "none", stroke(GZ.brass, 3)) +
    shine(-8, -32, 3, 6, 10, 0.6);
  if (o.steam !== false)
    a += path("M-4 -64q-5 -6 0 -11t0 -11M6 -62q-5 -6 0 -11", "none", {
      ...stroke("#FFFFFF", 2.6),
      opacity: 0.85,
    });
  // cups
  const k = clamp(o.cups ?? 3, 0, 4);
  for (let i = 0; i < k; i++) {
    const cx = TRAY_CUPS[i];
    const cy = i % 2 ? -8 : -6;
    a += path(
      `M${cx - 6} ${cy - 14}L${cx - 5} ${cy}H${cx + 5}L${cx + 6} ${cy - 14}Z`,
      "#EAFBF2",
      stroke("#7FB7A6", 2),
    );
    a += path(
      `M${cx - 5.4} ${cy - 9}L${cx - 5} ${cy - 1}H${cx + 5}L${cx + 5.4} ${cy - 9}Z`,
      "#B9E8A8",
    );
    a += path(
      `M${cx - 6} ${cy - 14}H${cx + 6}`,
      "none",
      stroke(GZ.marigold, 2.4),
    );
  }
  return place(a, x, base, s);
}

/** Scene centres of the cups on teaTray(x, base, s, { cups }). */
export const teaCupPoints = (
  x: number,
  base: number,
  s: number,
  count: number,
): Array<[number, number]> =>
  TRAY_CUPS.slice(0, clamp(count, 0, 4)).map(
    (cx, i) => [x + cx * s, base + (i % 2 ? -15 : -13) * s] as [number, number],
  );

/** A little toy sand pyramid on (x, base) with a spade. ≈ 60 wide × 44 tall at s = 1. */
export function sandPyramid(
  x: number,
  base: number,
  s: number,
  o: { flag?: string | false; bucket?: string | false } = {},
): string {
  let a = gshadow(0, 0, 36, 5);
  a += path("M-30 0L0 -40L30 0Z", "#FCE0A6", stroke(GZ.sandLine, 3));
  a += path("M0 -40L30 0L8 0Z", "#F1C68A");
  a += path("M-22 -10H6M-14 -22H4", "none", {
    ...stroke(GZ.sandDeep, 2),
    opacity: 0.7,
  });
  a += path("M-30 0L0 -40L30 0Z", "none", stroke(GZ.sandLine, 3));
  if (o.flag)
    a +=
      path("M0 -40V-62", "none", stroke(GZ.woodLine, 2.6)) +
      path("M0 -62L16 -57L0 -52Z", o.flag, stroke(darken(o.flag, 0.35), 2));
  if (o.bucket) {
    const bc = o.bucket;
    a +=
      path("M34 -2L32 -22H52L50 -2Z", bc, stroke(darken(bc, 0.38), 2.6)) +
      path("M32 -22Q42 -36 52 -22", "none", stroke(darken(bc, 0.38), 2.2)) +
      path("M33 -16H51", "none", stroke("#FFFFFF", 2.4));
  }
  return place(a, x, base, s);
}

/* ------------------------------------------------------------------ lanterns, telescope, night magic */

export interface GlassLanternOpts {
  /** Metal colour. */
  color?: string;
  /** Glass pane colours [sides, middle]. */
  glass?: [string, string];
  lit?: boolean;
  /** Soft glow around a lit lantern (default on when lit). */
  glow?: boolean;
  /** Length of the hanging cord above the ring. */
  cord?: number;
}

/**
 * A hanging metal lantern with coloured glass panes and a little domed cap. (x, y) = the hook at
 * the top. ≈ 36 wide × 78 tall at s = 1.
 */
export function glassLantern(
  x: number,
  y: number,
  s: number,
  o: GlassLanternOpts = {},
): string {
  const m = o.color ?? GZ.brass;
  const ml = darken(m, 0.45);
  const [gs, gm] = o.glass ?? [GZ.pink, GZ.teal];
  const lit = o.lit !== false;
  let a = "";
  if (lit && o.glow !== false) a += softGlow(0, 40, 44, "#FFE7A0", 1.1);
  if (o.cord) a += path(`M0 ${-o.cord}V0`, "none", stroke(ml, 2));
  a += circle(0, 3, 3.6, "none", stroke(ml, 2.2));
  a += path("M0 6V12", "none", stroke(ml, 2.4));
  // dome cap
  a += path("M-14 24Q-14 10 0 10Q14 10 14 24Z", m, stroke(ml, 2.6));
  a += circle(0, 9, 2.6, m, stroke(ml, 1.6));
  // body: three visible panes
  const pane = (x0: number, x1: number, x2: number, x3: number, c: string) =>
    path(
      `M${x0} 26L${x1} 56L${x2} 56L${x3} 26Z`,
      lit ? lighten(c, 0.35) : c,
      stroke(ml, 2.2),
    );
  a +=
    pane(-16, -10, -5, -6, gs) +
    pane(16, 10, 5, 6, gs) +
    pane(-6, -5, 5, 6, gm);
  if (lit)
    a +=
      ellipse(0, 44, 3.4, 6, "#FFF6D0", { opacity: 0.95 }) +
      ellipse(0, 46, 6, 9, "#FFE38A", { opacity: 0.45 });
  a += rect(-17, 22, 34, 6, 3, m, stroke(ml, 2.4));
  a += path("M-11 56H11L6 66H-6Z", m, stroke(ml, 2.4));
  a +=
    path("M0 66V74", "none", stroke(ml, 2.4)) +
    circle(0, 76, 2.6, m, stroke(ml, 1.4));
  a += path("M-10 30L-7 50", "none", { ...stroke("#FFFFFF", 2), opacity: 0.7 });
  return place(a, x, y, s);
}

/** Hook points along a sagging line from (x0, y0) to (x1, y1) for `count` lanterns. */
export function lanternLinePoints(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  count: number,
  sag = 24,
): Array<[number, number]> {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag * 2;
  return range(count).map((i) => {
    const t = (i + 0.5) / count;
    return [
      (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * mx + t * t * x1,
      (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * my + t * t * y1,
    ] as [number, number];
  });
}

/**
 * A string of glass lanterns from (x0, y0) to (x1, y1). `slots` sets the spacing (positions along
 * the line); the first `count` slots get a lantern. Colours cycle through `colors`.
 */
export function lanternLine(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  o: {
    count?: number;
    slots?: number;
    colors?: Array<[string, string]>;
    sag?: number;
    s?: number;
    lit?: boolean;
    cord?: number;
    metal?: string;
  } = {},
): string {
  const sag = o.sag ?? 24;
  const slots = o.slots ?? o.count ?? 5;
  const count = clamp(o.count ?? slots, 0, slots);
  const cols = o.colors ?? [
    [GZ.pink, GZ.teal],
    [GZ.teal, GZ.marigold],
    [GZ.violet, GZ.pink],
    [GZ.marigold, GZ.lapis],
  ];
  let s = path(
    `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag * 2)} ${n(x1)} ${n(y1)}`,
    "none",
    stroke("#B98A5E", 2.6),
  );
  lanternLinePoints(x0, y0, x1, y1, slots, sag)
    .slice(0, count)
    .forEach(
      ([px, py], i) =>
        (s += glassLantern(px, py + (o.cord ?? 8) * (o.s ?? 1), o.s ?? 1, {
          glass: cols[i % cols.length],
          lit: o.lit,
          cord: o.cord ?? 8,
          color: o.metal,
        })),
    );
  return s;
}

/** Brass telescope on a tripod, standing on (x, base), pointing up to the right by `angle` degrees. ≈ 90 wide × 110 tall at s = 1. */
export function telescope(
  x: number,
  base: number,
  s: number,
  o: { color?: string; angle?: number; flip?: boolean } = {},
): string {
  const c = o.color ?? GZ.lapis;
  const cl = darken(c, 0.4);
  const bl = GZ.woodLine;
  let a = gshadow(0, 0, 38, 5);
  a +=
    path("M0 -60L-28 0M0 -60L28 0M0 -60L4 0", "none", stroke(bl, 6)) +
    path("M0 -60L-28 0M0 -60L28 0M0 -60L4 0", "none", stroke(GZ.wood, 3));
  const ang = -(o.angle ?? 40);
  let t = "";
  t += rect(-34, -9, 76, 18, 8, c, stroke(cl, 3));
  t += rect(38, -12, 14, 24, 4, lighten(c, 0.3), stroke(cl, 3));
  t += rect(-46, -6, 14, 12, 4, GZ.brass, stroke(GZ.brassLine, 2.6));
  t += path("M-20 -9V9M14 -9V9", "none", stroke(GZ.brass, 4));
  t += path("M-28 -4H30", "none", { ...stroke("#FFFFFF", 3), opacity: 0.55 });
  a += place(t, 0, -64, 1, false, ang);
  a += circle(0, -62, 6, GZ.brass, stroke(GZ.brassLine, 2.4));
  return place(a, x, base, s, !!o.flip);
}

/** A shooting star at (x, y) with a long sparkly tail trailing up to the right (flip to trail left). ≈ 150 wide at s = 1. */
export function shootingStar(
  x: number,
  y: number,
  s: number,
  o: { color?: string; flip?: boolean; angle?: number } = {},
): string {
  const c = o.color ?? "#FFE38A";
  let a = path("M4 -4L136 -60L130 -46Z", "#FFF6D6", { opacity: 0.8 });
  a += path("M8 -2L110 -40", "none", {
    ...stroke("#FFFFFF", 3),
    opacity: 0.85,
  });
  a += softGlow(0, 0, 24, "#FFF3B0", 1.2);
  a += star(0, 0, 14, c, { outline: darken(c, 0.25), width: 3, rot: -12 });
  a += sparkle(58, -30, 5, "#FFFFFF") + sparkle(98, -38, 4, "#FFFFFF");
  return place(a, x, y, s, !!o.flip, o.angle ?? 0);
}

/* ------------------------------------------------------------------ desert critters */

/** A fennec fox with huge ears sitting on (x, base), or just peeking from a burrow (`peek`). ≈ 70 wide × 80 tall at s = 1. */
export function fennec(
  x: number,
  base: number,
  s: number,
  o: { mood?: Mood; flip?: boolean; peek?: boolean; look?: number } = {},
): string {
  const fur = "#FFE2B8";
  const L = "#C9935C";
  const ear = "#FFC2C8";
  let a = "";
  const hy = o.peek ? -18 : -52;
  if (o.peek)
    a +=
      ellipse(0, 0, 40, 10, "#C9935C", { opacity: 0.55 }) +
      ellipse(0, -1, 32, 7, "#8A5E44", { opacity: 0.55 });
  else {
    a += gshadow(0, 0, 30, 5);
    a +=
      path(
        "M14 -8C34 -6 44 -18 40 -34C36 -24 26 -18 12 -18Z",
        fur,
        stroke(L, 2.6),
      ) + path("M38 -30C42 -34 42 -38 40 -40C36 -36 34 -34 34 -32Z", "#FFFFFF");
    a += path(
      "M-20 -4C-24 -30 -14 -42 0 -42C14 -42 24 -30 20 -4Q0 2 -20 -4Z",
      fur,
      stroke(L, 2.8),
    );
    a += ellipse(0, -18, 9, 12, "#FFF6EA");
    a +=
      ellipse(-9, -2, 8, 4, fur, stroke(L, 2.4)) +
      ellipse(9, -2, 8, 4, fur, stroke(L, 2.4));
  }
  for (const side of [-1, 1]) {
    a += path(
      `M${side * 10} ${hy - 10}L${side * 34} ${hy - 46}Q${side * 30} ${hy - 12} ${side * 22} ${hy - 4}Z`,
      fur,
      stroke(L, 2.8),
    );
    a += path(
      `M${side * 13} ${hy - 12}L${side * 30} ${hy - 38}Q${side * 27} ${hy - 14} ${side * 21} ${hy - 8}Z`,
      ear,
    );
  }
  a += path(
    `M-24 ${hy}C-24 ${hy - 18} -12 ${hy - 22} 0 ${hy - 22}C12 ${hy - 22} 24 ${hy - 18} 24 ${hy}C24 ${hy + 12} 12 ${hy + 18} 0 ${hy + 18}C-12 ${hy + 18} -24 ${hy + 12} -24 ${hy}Z`,
    fur,
    stroke(L, 2.8),
  );
  a += path(
    `M-12 ${hy + 8}Q0 ${hy + 20} 12 ${hy + 8}Q0 ${hy + 2} -12 ${hy + 8}Z`,
    "#FFF6EA",
  );
  a += face({
    x: 0,
    y: hy - 2,
    s: 0.62,
    mood: o.mood ?? "happy",
    look: o.look,
    gap: 12,
    blush: "#FFA8A0",
  });
  a += ellipse(0, hy + 8, 3, 2.2, "#7A5A4E");
  a += shine(-12, hy - 14, 4, 2.4, -20, 0.6);
  return place(a, x, base, s, !!o.flip);
}

/** A fennec burrow: a dark hole with a sandy rim, centred on (x, base). ≈ 80 wide at s = 1. */
export function burrow(
  x: number,
  base: number,
  s: number,
  o: { time?: GTime } = {},
): string {
  const night = o.time === "night";
  const a =
    ellipse(
      0,
      0,
      42,
      12,
      night ? "#8F87CA" : "#F6D296",
      stroke(night ? "#5E58A0" : GZ.sandLine, 2.4),
    ) +
    ellipse(0, -1, 32, 7, night ? "#4A4592" : "#9A6A4E") +
    path("M-30 -4Q0 -12 30 -4", "none", {
      ...stroke("#FFFFFF", 2.4),
      opacity: 0.5,
    });
  return place(a, x, base, s);
}

/** A fish leaping out of the water with a splash; (x, y) = the waterline, leaping up to the right. ≈ 100 wide × 80 tall at s = 1. */
export function jumpingFish(
  x: number,
  y: number,
  s: number,
  o: { color?: string; flip?: boolean } = {},
): string {
  const c = o.color ?? "#FFA07A";
  const ln = darken(c, 0.4);
  let a =
    ellipse(-30, 2, 30, 7, "none", {
      ...stroke("#FFFFFF", 3.4),
      opacity: 0.9,
    }) +
    ellipse(-30, 2, 15, 3.4, "none", {
      ...stroke("#FFFFFF", 2.6),
      opacity: 0.75,
    });
  for (const [dx, dy, r] of [
    [-46, -16, 3.6],
    [-34, -30, 3],
    [-20, -22, 3.2],
    [-54, -6, 2.6],
  ] as const)
    a += path(
      `M${dx} ${dy - r * 1.6}C${dx + r} ${dy - r * 0.2} ${dx + r} ${dy + r} ${dx} ${dy + r}C${dx - r} ${dy + r} ${dx - r} ${dy - r * 0.2} ${dx} ${dy - r * 1.6}Z`,
      "#E8FBFF",
      stroke("#7FC6DA", 1.6),
    );
  let f = path(
    "M-26 0L-46 -14L-41 0L-46 14Z",
    darken(c, 0.06),
    stroke(ln, 2.6),
  );
  f += path(
    "M-28 0C-20 -17 10 -19 26 -5C31 -1 31 2 26 6C10 19 -20 17 -28 0Z",
    c,
    stroke(ln, 2.8),
  );
  f += path("M-16 6C0 13 14 11 23 4C10 9 -4 9 -16 6Z", lighten(c, 0.45));
  f += path("M-8 -13Q2 -27 13 -12Z", darken(c, 0.1), stroke(ln, 2.2));
  f += path("M-6 -13Q-10 0 -6 12M5 -15Q1 0 5 13", "none", {
    ...stroke(lighten(c, 0.5), 3.4),
    opacity: 0.85,
  });
  f += circle(16, -4, 3.6, P.ink) + circle(17.3, -5.3, 1.3, "#FFFFFF");
  f += path("M22 4q3 2 5 -1", "none", stroke(P.ink, 1.8));
  f += ellipse(13, 3, 3, 1.8, P.blush, { opacity: 0.7 });
  f += shine(-8, -8, 7, 2.4, -10, 0.6);
  a += place(f, 8, -42, 1, false, -32);
  return place(a, x, y, s, !!o.flip);
}

/** A sandstone rock with a soft desert look (wraps the Savanna boulder). */
export const sandRock = (
  x: number,
  base: number,
  w: number,
  h: number,
  o: { time?: GTime } = {},
): string =>
  boulder(x, base, w, h, {
    color: o.time === "night" ? "#9D94D4" : "#F5D6B6",
    line: o.time === "night" ? "#5E58A0" : "#B98A6A",
    lichen: false,
  });

/** A little tuft of dry desert grass (wraps the Savanna grass tuft in sandy greens). */
export const desertTuft = (
  x: number,
  base: number,
  s: number,
  o: { flip?: boolean; green?: boolean } = {},
): string =>
  grassTuft(x, base, s, {
    color: o.green ? "#B9DC8C" : "#E9D28E",
    blades: 5,
    flip: o.flip,
  });

/** Soft hoof prints in the sand from (x, y), stepping by (dx, dy). */
export function hoofPrints(
  x: number,
  y: number,
  o: {
    count?: number;
    dx?: number;
    dy?: number;
    s?: number;
    color?: string;
  } = {},
): string {
  const k = o.count ?? 5;
  const s = o.s ?? 1;
  const c = o.color ?? "#D9A86E";
  let a = "";
  for (let i = 0; i < k; i++) {
    const px = x + (o.dx ?? 34) * i;
    const py = y + (o.dy ?? 0) * i + (i % 2 ? 7 : -7) * s;
    a +=
      ellipse(px - 3.4 * s, py, 3.2 * s, 4.6 * s, c, { opacity: 0.55 }) +
      ellipse(px + 3.4 * s, py, 3.2 * s, 4.6 * s, c, { opacity: 0.55 });
  }
  return a;
}

/** Golden ground glints (four-point sparkles) scattered in a box. */
export function sandSparkles(
  seed: number,
  count: number,
  box: { x: number; y: number; w: number; h: number },
  color = "#FFFFFF",
): string {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < count; i++)
    s += sparkle(
      box.x + r() * box.w,
      box.y + r() * box.h,
      3 + r() * 3,
      color,
      0.85,
    );
  return s;
}

/** A soft pastel glow band along the horizon (festive nights, sunsets). */
export function horizonGlow(
  y: number,
  o: { w?: number; color?: string; h?: number; opacity?: number } = {},
): string {
  const w = o.w ?? 800;
  const hh = o.h ?? 60;
  const c = o.color ?? "#FFB8DA";
  return (
    ellipse(w / 2, y, w * 0.7, hh, c, { opacity: o.opacity ?? 0.22 }) +
    ellipse(w / 2, y, w * 0.45, hh * 0.6, c, {
      opacity: (o.opacity ?? 0.22) * 0.9,
    })
  );
}

/** A gently sagging rope between two points. */
export const rope = (
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  sag = 10,
  color = "#B98A5E",
): string =>
  path(
    `M${n(x0)} ${n(y0)}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag)} ${n(x1)} ${n(y1)}`,
    "none",
    stroke(color, 2.4),
  );

/** The Savanna Safari palette, handy for the visiting cast's accessories. */
export { SV };
