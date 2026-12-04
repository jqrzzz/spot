/**
 * Level 3 — Starry Night at the Pyramids.
 * The world's finale: a warm, starry desert night. Soft coloured beams light up the three
 * great pyramids, strings of glass lanterns glow overhead and shooting stars whizz by.
 * Humphrey cheers in his best blanket, Kito and Ziggy dance along, Kiko peers through her
 * telescope at the moon and a fennec fox is getting sleepy.
 * Practises colours, shapes, size, counting, sequences, left & right, position, feelings,
 * patterns, memory and the night sky.
 */
import type { Level, Point } from "../../core/types.ts";
import {
  circle,
  ellipse,
  face,
  heart,
  n,
  path,
  sparkle,
  star,
  stroke,
} from "../../art/kit.ts";
import { kiko, kito, ziggy } from "../savanna-safari/characters.ts";
import { camel, humphrey } from "./characters.ts";
import {
  GZ,
  desertSky,
  desertTuft,
  farDunes,
  fennec,
  gizaPyramids,
  gizaSheet,
  glassLantern,
  lanternLinePoints,
  lightBeam,
  moon,
  nightVeil,
  pyramid,
  sandGround,
  sandMound,
  sandSparkles,
  shootingStar,
  softGlow,
  stars,
  telescope,
} from "./props.ts";

/* ------------------------------------------------------------------ layout */

const HORIZON = 330;
/** The three pyramids: foot of the big one, scale. */
const TRIO: [number, number, number] = [236, 338, 0.64];
/** Where the light-show shape glows on the middle pyramid. */
const GLOW: [number, number] = [384, 264];
/** The moon (centre, radius) with its sleepy / loving face. */
const MOON: [number, number, number] = [710, 194, 45];
/** Two strings of lanterns: the left one goes lantern, star, lantern, star… (one star turns into a lantern in the changed picture). */
const LEFT_LINE = [-20, 16, 390, 34, 14] as const;
const RIGHT_LINE = [410, 34, 820, 16, 14] as const;
const leftHooks = lanternLinePoints(
  LEFT_LINE[0],
  LEFT_LINE[1],
  LEFT_LINE[2],
  LEFT_LINE[3],
  6,
  LEFT_LINE[4],
);
const rightHooks = lanternLinePoints(
  RIGHT_LINE[0],
  RIGHT_LINE[1],
  RIGHT_LINE[2],
  RIGHT_LINE[3],
  6,
  RIGHT_LINE[4],
);
const LANTERN_S = 0.8;
const lanternPts = (count: number): Point[] =>
  rightHooks
    .slice(0, count)
    .map(([x, y]) => [n(x), n(y + 40 * LANTERN_S)] as Point);
const PINK: [string, string] = [GZ.pink, "#FFD3E2"];
const BLUE: [string, string] = [GZ.lapis, "#CFE0FF"];
const GOLD: [string, string] = [GZ.marigold, "#FFF0B8"];
/** The cast. */
const HUM: [number, number, number] = [400, 574, 1];
const KITO: [number, number, number] = [196, 584, 0.86];
const ZIG: [number, number, number] = [598, 588, 0.8];
const KIKO: [number, number, number] = [748, 500, 0.62];
const SCOPE: [number, number, number] = [694, 506, 0.8];
const FENNEC: [number, number, number] = [62, 574, 0.86];
/** The shooting stars: the second only whizzes by in the changed picture. */
const SHOOT: [number, number] = [480, 198];

/* ------------------------------------------------------------------ level */

export const level3: Level = {
  id: "gz-3",
  title: "Starry Night at the Pyramids",
  findCount: 5,
  bigCount: 11,
  differences: [
    {
      id: "tint",
      kind: "color",
      theme: "colors",
      hit: { type: "rect", x: 136, y: 204, w: 196, h: 136 },
      label: "Purple or orange pyramid?",
      say: "The big pyramid glows purple… and now it glows orange!",
    },
    {
      id: "glow",
      kind: "shape",
      theme: "shapes",
      hit: { type: "circle", cx: GLOW[0], cy: GLOW[1], r: 38 },
      label: "Star or heart?",
      say: "A star shines on the pyramid… and now a heart!",
    },
    {
      id: "moon",
      kind: "expression",
      theme: "emotions",
      hit: { type: "circle", cx: MOON[0], cy: MOON[1], r: 52 },
      label: "Sleepy moon or loving moon?",
      say: "The moon is sleepy… and now it has heart eyes!",
    },
    {
      id: "lanterns",
      kind: "count",
      theme: "counting",
      hit: { type: "rect", x: 420, y: 22, w: 336, h: 92 },
      label: "4 lanterns and 5 lanterns",
      say: "Four lanterns… and five lanterns glowing in a row!",
      count: { a: lanternPts(4), b: lanternPts(5) },
    },
    {
      id: "trunk",
      kind: "position",
      theme: "position",
      hit: { type: "rect", x: 150, y: 410, w: 122, h: 120 },
      label: "Trunk up or trunk down?",
      say: "Kito’s trunk points down… and now it swings up high!",
    },
    {
      id: "scope",
      kind: "direction",
      theme: "left-right",
      hit: { type: "rect", x: 616, y: 400, w: 120, h: 110 },
      label: "Telescope left or right?",
      say: "The telescope points one way… and then the other way!",
    },
    {
      id: "shooting",
      kind: "add",
      theme: "nature",
      hit: { type: "rect", x: SHOOT[0] - 28, y: SHOOT[1] - 66, w: 150, h: 90 },
      label: "Shooting star or none?",
      say: "Whoosh! A shooting star! Make a wish!",
    },
    {
      id: "sequence",
      kind: "pattern",
      theme: "sequences",
      hit: { type: "rect", x: leftHooks[3][0] - 34, y: 30, w: 68, h: 84 },
      label: "Star or lantern?",
      say: "Lantern, star, lantern, star… one star turned into a lantern!",
    },
    {
      id: "fennec",
      kind: "remove",
      theme: "memory",
      hit: { type: "rect", x: 20, y: 470, w: 88, h: 112 },
      label: "Fox or no fox?",
      say: "A little fennec fox comes to the party… and now it has tiptoed home!",
    },
    {
      id: "star",
      kind: "size",
      theme: "size",
      hit: { type: "rect", x: leftHooks[5][0] - 36, y: 40, w: 72, h: 76 },
      label: "Small or big star?",
      say: "A small star… and a big shiny star!",
    },
    {
      id: "hat",
      kind: "add",
      theme: "nature",
      hit: { type: "rect", x: 346, y: 316, w: 108, h: 80 },
      label: "Hat or no hat?",
      say: "Humphrey puts on his party hat!",
    },
  ],
  draw(c) {
    let s = gizaSheet();

    /* starry night sky */
    s += desertSky("night");
    s += stars(3, 46, { x: 0, y: 90, w: 800, h: 190 });
    s +=
      sparkle(120, 150, 8, "#FFF6D8") +
      sparkle(640, 120, 7, "#FFF6D8") +
      sparkle(330, 170, 6, "#FFF6D8");
    s += softGlow(MOON[0], MOON[1], 70, "#FFF6D8", 0.6);
    s += moon(MOON[0], MOON[1], MOON[2], {
      full: true,
      mood: false,
      halo: false,
    });
    s += face({
      x: MOON[0],
      y: MOON[1] - 2,
      s: 2.15,
      mood: c.pick("moon", "sleepy", "love"),
      blush: "#FFA8A0",
      gap: 11,
    });
    s += shootingStar(96, 210, 0.7, { flip: true });
    if (c.on("shooting")) s += shootingStar(SHOOT[0], SHOOT[1], 0.9);

    /* the light show: soft beams behind the three pyramids */
    s += farDunes(HORIZON - 8, { time: "night", seed: 2, layer: 0 });
    s += lightBeam(TRIO[0] - 20, HORIZON, {
      color: "pink",
      angle: -18,
      len: 300,
    });
    s += lightBeam(TRIO[0] + 150, HORIZON, {
      color: "teal",
      angle: 6,
      len: 300,
    });
    s += lightBeam(TRIO[0] + 300, HORIZON, {
      color: "lilac",
      angle: 22,
      len: 280,
    });
    s += farDunes(HORIZON + 4, { time: "night", seed: 6, height: 34 });
    s += gizaPyramids(TRIO[0], TRIO[1], TRIO[2], {
      time: "night",
      tints: [c.pick("tint", GZ.violet, GZ.coral), GZ.pink, GZ.teal],
      tintAmount: 0.55,
    });
    s += softGlow(GLOW[0], GLOW[1], 26, "#FFF3B0", 0.9);
    s += c.on("glow")
      ? heart(GLOW[0], GLOW[1] + 3, 29, "#FF9DC0", {
          ...stroke("#FFFFFF", 3.4),
          opacity: 0.95,
        })
      : star(GLOW[0], GLOW[1], 31, "#FFE38A", {
          outline: "#FFFFFF",
          width: 3.4,
          opacity: 0.95,
        });
    s += sandGround(HORIZON - 4, { time: "night", seed: 5 });
    s += sandSparkles(8, 18, { x: 20, y: 360, w: 760, h: 200 }, "#FFF6D8");
    s += nightVeil({ opacity: 0.14 });

    /* a camel dozing by the pyramids and lanterns glowing on the sand */
    s += camel(600, 372, 0.42, {
      blanket: GZ.violet,
      hem: GZ.marigold,
      sleepy: true,
      graze: true,
    });
    s += sandMound(70, 520, 200, 34, { time: "night", flip: true });
    s +=
      postLantern(270, 410, 0.62, PINK) +
      postLantern(512, 404, 0.56, BLUE) +
      postLantern(84, 452, 0.5, GOLD);

    /* strings of glowing lanterns */
    s += lanternString(LEFT_LINE, leftHooks, c.pick("star", 17, 25), (i) =>
      i % 2 === 0 || (i === 3 && c.on("sequence"))
        ? [PINK, BLUE, GOLD][((i / 2) % 3) | 0]
        : false,
    );
    s += lanternString(RIGHT_LINE, rightHooks, 17, (i) =>
      i < c.pick("lanterns", 4, 5) ? [GOLD, PINK, BLUE, GOLD, PINK][i] : null,
    );

    /* Kiko watches the moon through her telescope */
    s += sandMound(720, 520, 200, 40, { time: "night" });
    s += telescope(SCOPE[0], SCOPE[1], SCOPE[2], {
      angle: 38,
      flip: c.on("scope"),
      color: GZ.violet,
    });
    s += kiko(KIKO[0], KIKO[1], {
      s: KIKO[2],
      pose: "cheer",
      mood: "joy",
      look: -1,
    });

    /* the fennec on the left */
    if (!c.on("fennec"))
      s += fennec(FENNEC[0], FENNEC[1], FENNEC[2], { mood: "joy", look: 1 });

    /* the party: Kito, Humphrey and Ziggy */
    s += kito(KITO[0], KITO[1], {
      s: KITO[2],
      pose: "cheer",
      trunk: c.pick("trunk", "down", "up"),
      mood: "joy",
      scarf: GZ.pink,
      flower: GZ.marigold,
    });
    s += ziggy(ZIG[0], ZIG[1], {
      s: ZIG[2],
      pose: "prance",
      mood: "joy",
      look: -1,
      bow: GZ.pink,
      scarf: GZ.teal,
    });
    s += humphrey(HUM[0], HUM[1], {
      s: HUM[2],
      pose: "cheer",
      mood: "joy",
      blanket: GZ.teal,
      blanketPattern: "zigzag",
      trim: [GZ.marigold, "#FFFFFF"],
      tassels: GZ.pink,
      necklace: GZ.marigold,
      hat: c.on("hat") ? "#FFC2D6" : false,
      hatBand: GZ.marigold,
    });

    /* little tufts and sparkles in front */
    s +=
      desertTuft(300, 590, 0.8) +
      desertTuft(500, 594, 0.8, { flip: true }) +
      desertTuft(770, 588, 0.9);
    s += ellipse(400, 598, 300, 10, "#FFFFFF", { opacity: 0.08 });
    return s;
  },
  sticker: {
    id: "st-gz-3",
    name: "Starry Pyramid",
    draw: () =>
      gizaSheet() +
      circle(100, 100, 84, "#4B4AA6", stroke("#8F87CA", 3)) +
      stars(5, 10, { x: 30, y: 30, w: 140, h: 60 }) +
      moon(146, 54, 16, { full: true, mood: "sleepy", halo: false }) +
      lightBeam(70, 150, { color: "pink", angle: -14, len: 120, w: 40 }) +
      lightBeam(130, 150, { color: "teal", angle: 14, len: 120, w: 40 }) +
      pyramid(96, 156, 128, 96, {
        time: "night",
        tint: GZ.violet,
        tintAmount: 0.5,
        courses: 5,
      }) +
      star(92, 126, 14, "#FFE38A", { outline: "#FFFFFF", width: 2.6 }) +
      path(
        "M22 150Q100 140 178 150Q170 178 100 184Q30 178 22 150Z",
        "#B7AEE6",
        stroke("#7E76C2", 3),
      ) +
      glassLantern(40, 60, 0.6, { glass: PINK, cord: 6 }) +
      sparkle(60, 40, 7, "#FFF6D8") +
      sparkle(176, 100, 6, "#FFF6D8"),
  },
};

/**
 * A string hanging from the given hooks. `item(i)` gives each hook a lantern (its glass colours),
 * a glowing star (false) or nothing (null).
 */
function lanternString(
  line: readonly [number, number, number, number, number],
  hooks: Array<[number, number]>,
  lastStar: number,
  item: (i: number) => [string, string] | false | null,
): string {
  const [x0, y0, x1, y1, sag] = line;
  let s = path(
    `M${x0} ${y0}Q${n((x0 + x1) / 2)} ${n((y0 + y1) / 2 + sag * 2)} ${x1} ${y1}`,
    "none",
    stroke("#B98A5E", 2.6),
  );
  hooks.forEach(([x, y], i) => {
    const it = item(i);
    if (it === null) return;
    if (it)
      s += glassLantern(x, y + 6 * LANTERN_S, LANTERN_S, {
        glass: it,
        cord: 6,
      });
    else {
      const r = i === hooks.length - 1 ? lastStar : 17;
      s +=
        path(
          `M${n(x)} ${n(y)}V${n(y + 42 - r)}`,
          "none",
          stroke("#B98A5E", 2),
        ) +
        softGlow(x, y + 42, r + 5, "#FFF3B0", 0.9) +
        star(x, y + 42, r, "#FFE38A", { outline: "#E8B04A", width: 3 }) +
        sparkle(x + r * 0.8, y + 42 - r, 5, "#FFFFFF");
    }
  });
  return s;
}

/** A lantern hanging from a little crook-topped post standing on (x, base). */
function postLantern(
  x: number,
  base: number,
  k: number,
  glass: [string, string],
): string {
  const top = base - 150 * k;
  const hx = x + 26 * k;
  const d = `M${n(x)} ${n(base)}V${n(top + 12 * k)}Q${n(x)} ${n(top)} ${n(x + 12 * k)} ${n(top)}H${n(hx)}`;
  return (
    ellipse(x, base, 14 * k, 4 * k, "#2F2E80", { opacity: 0.18 }) +
    path(d, "none", stroke(GZ.woodLine, 7 * k)) +
    path(d, "none", stroke(GZ.wood, 3.4 * k)) +
    glassLantern(hx, top, k, { glass, cord: 6 })
  );
}
