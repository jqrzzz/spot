/**
 * Level 2 — Picnic by the Nile.
 * A warm golden afternoon on the river bank. Triangle-sailed boats glide along the Nile, ibises
 * wade in the shallows by the papyrus and the far pyramids glow in the low sun. Humphrey has
 * spread a picnic rug with mint tea, Jabari has brought a basket of fruit, and Zuri has come
 * to the little fruit stall for oranges and dates.
 * Practises colours, counting, patterns, shapes, feelings, left & right and memory.
 */
import type { Level, Point } from "../../core/types.ts";
import {
  circle,
  ellipse,
  n,
  path,
  sparkle,
  stroke,
  url,
} from "../../art/kit.ts";
import { birdFlock, jabari, zuri } from "../savanna-safari/characters.ts";
import { basket } from "../savanna-safari/props.ts";
import { humphrey } from "./characters.ts";
import {
  GZ,
  cushion,
  desertSky,
  desertTuft,
  farBank,
  felucca,
  fruitStall,
  gizaPyramids,
  gizaSheet,
  ibis,
  jumpingFish,
  nileRiver,
  papyrus,
  rug,
  sandGround,
  sandSparkles,
  shoreLine,
  stallOrangePoints,
  streakCloud,
  sun,
  teaTray,
  waterLily,
} from "./props.ts";

/* ------------------------------------------------------------------ layout */

/** Top of the river (the far bank) and the near shore. */
const FAR = 214;
const SHORE = 386;
/** The big felucca (waterline, scale) and the little one further off. */
const BIG_BOAT: [number, number, number] = [262, 328, 0.74];
const SMALL_BOAT: [number, number, number] = [520, 262, 0.44];
/** Ibises wading in the shallows; the third only wades in in the changed picture. */
const IBISES: Array<[number, number, number, "wade" | "peck", boolean]> = [
  [70, 384, 0.86, "wade", false],
  [132, 392, 0.84, "peck", true],
  [176, 386, 0.78, "wade", true],
];
const ibisPts = (count: number): Point[] =>
  IBISES.slice(0, count).map(([x, y, k]) => [n(x), n(y - 44 * k)] as Point);
/** The fruit stall (base centre, scale). */
const STALL: [number, number, number] = [104, 576, 1];
const orangePts = (count: number): Point[] =>
  stallOrangePoints(STALL[0], STALL[1], STALL[2], count).map(
    ([x, y]) => [n(x), n(y)] as Point,
  );
/** The picnic rug. */
const RUG = { x: 340, y: 540, w: 240, h: 50 } as const;
/** The cast. */
const HUM: [number, number, number] = [282, 568, 1];
const JAB: [number, number, number] = [466, 576, 0.8];
const ZURI: [number, number, number] = [694, 588, 0.78];
/** The leaping fish. */
const FISH: [number, number] = [420, 344];

/* ------------------------------------------------------------------ level */

export const level2: Level = {
  id: "gz-2",
  title: "Picnic by the Nile",
  findCount: 4,
  bigCount: 8,
  differences: [
    {
      id: "sail",
      kind: "pattern",
      theme: "patterns",
      hit: { type: "rect", x: 228, y: 172, w: 104, h: 144 },
      label: "Plain or striped sail?",
      say: "The big boat has a plain sail… and now a stripy one!",
    },
    {
      id: "fish",
      kind: "add",
      theme: "nature",
      hit: { type: "rect", x: 356, y: 290, w: 98, h: 66 },
      label: "Fish or no fish?",
      say: "Splash! A little fish jumps out of the river!",
    },
    {
      id: "blanket",
      kind: "color",
      theme: "colors",
      hit: { type: "rect", x: HUM[0] - 84, y: 438, w: 100, h: 86 },
      label: "Purple or orange blanket?",
      say: "Humphrey’s blanket is purple… and now it is orange!",
    },
    {
      id: "ibises",
      kind: "count",
      theme: "counting",
      hit: { type: "rect", x: 24, y: 318, w: 192, h: 82 },
      label: "2 ibises and 3 ibises",
      say: "Two ibises… and three ibises wading in the water!",
      count: { a: ibisPts(2), b: ibisPts(3) },
    },
    {
      id: "hat",
      kind: "add",
      theme: "memory",
      hit: { type: "rect", x: JAB[0] - 50, y: 420, w: 100, h: 66 },
      label: "Sun hat or no hat?",
      say: "Jabari puts on his sun hat for the picnic!",
    },
    {
      id: "oranges",
      kind: "count",
      theme: "counting",
      hit: { type: "rect", x: 26, y: 464, w: 158, h: 64 },
      label: "2 oranges and 5 oranges",
      say: "Two oranges… and five oranges on the stall!",
      count: { a: orangePts(2), b: orangePts(5) },
    },
    {
      id: "boat",
      kind: "direction",
      theme: "left-right",
      hit: { type: "rect", x: 474, y: 160, w: 96, h: 120 },
      label: "Boat sails left or right?",
      say: "The little boat sails one way… and then the other way!",
    },
    {
      id: "neck",
      kind: "position",
      theme: "position",
      hit: { type: "rect", x: 622, y: 350, w: 128, h: 176 },
      label: "Head tilted or straight?",
      say: "Zuri tilts her head… and now she holds it up straight!",
    },
    // replay extra
    {
      id: "cushion",
      kind: "size",
      theme: "size",
      hit: { type: "rect", x: 512, y: 516, w: 98, h: 64 },
      label: "Small or big cushion?",
      say: "A small cushion… and a big comfy cushion!",
    },
  ],
  draw(c) {
    let s = gizaSheet();

    /* golden afternoon sky with the far pyramids */
    s += desertSky("golden");
    s += sun(700, 104, 36, { mood: "happy" });
    s +=
      streakCloud(180, 70, 200, { color: "#FFE9D6", shade: "#F7C2B4" }) +
      streakCloud(520, 120, 140, {
        color: "#FFEFE0",
        shade: "#F7C9B8",
        opacity: 0.9,
      });
    s += birdFlock(110, 130, {
      count: 3,
      s: 0.6,
      style: "silhouette",
      color: "#B07A8E",
      seed: 6,
    });
    s += gizaPyramids(320, FAR - 8, 0.44, { time: "golden", far: true });
    s += farBank(FAR, { time: "golden", palms: 5, seed: 3 });

    /* the Nile */
    s += nileRiver(FAR - 4, SHORE + 10, {
      time: "golden",
      seed: 4,
      wavelets: 14,
    });
    s += felucca(SMALL_BOAT[0], SMALL_BOAT[1], SMALL_BOAT[2], {
      sail: "#FFF6E8",
      stripes: 1,
      stripeColor: GZ.teal,
      flip: c.on("boat"),
      reflection: true,
    });
    s += felucca(BIG_BOAT[0], BIG_BOAT[1], BIG_BOAT[2], {
      sail: "#FFC2D6",
      stripes: c.pick("sail", 0, 2),
      stripeColor: GZ.marigold,
      pennant: GZ.coral,
      reflection: true,
    });
    if (c.on("fish"))
      s += jumpingFish(FISH[0], FISH[1], 0.8, { color: "#FFA36C" });
    s +=
      waterLily(560, 352, 0.6, { flower: GZ.pink }) +
      waterLily(140, 368, 0.5, { flower: false });

    /* ibises wading in the shallows by the papyrus */
    s += papyrus(24, 400, 0.84, { stems: 4 });
    for (const [x, y, k, pose, flip] of IBISES.slice(
      0,
      c.pick("ibises", 2, 3),
    ).sort((p, q) => p[1] - q[1]))
      s += ibis(x, y, k, { pose, flip });
    s += papyrus(774, 400, 0.9, { stems: 5, flip: true });

    /* the golden river bank */
    s += sandGround(SHORE, { time: "golden", seed: 9, wave: 6 });
    s += shoreLine(SHORE, { time: "golden", seed: 2 });
    s += sandSparkles(4, 10, { x: 20, y: 420, w: 760, h: 160 });

    /* the fruit stall */
    s += fruitStall(STALL[0], STALL[1], STALL[2], {
      oranges: c.pick("oranges", 2, 5),
      dates: 3,
      melon: true,
      awning: [GZ.coral, "#FFFFFF"],
    });

    /* the picnic rug */
    s += rug(RUG.x, RUG.y, RUG.w, RUG.h, {
      pattern: "zigzag",
      colors: [GZ.teal, "#FFFFFF", GZ.marigold],
    });
    s += cushion(560, 570, c.pick("cushion", 0.62, 1), {
      color: GZ.pink,
      band: GZ.marigold,
    });

    /* Zuri at the stall end of the bank */
    s += zuri(ZURI[0], ZURI[1], {
      s: ZURI[2],
      pose: "wave",
      mood: "happy",
      look: -1,
      spots: 12,
      neck: c.pick("neck", "tilt", "straight"),
      bow: GZ.pink,
      flip: true,
    });

    /* Humphrey pours the tea, Jabari brings the fruit */
    s += humphrey(HUM[0], HUM[1], {
      s: HUM[2],
      pose: "sit",
      mood: "joy",
      blanket: c.pick("blanket", GZ.violet, GZ.marigold),
      blanketPattern: "stripes",
      trim: c.pick(
        "blanket",
        [GZ.marigold, "#FFFFFF"] as [string, string],
        [GZ.coral, "#FFFFFF"] as [string, string],
      ),
      flower: GZ.pink,
    });
    s += teaTray(368, 552, 0.74, { cups: 4, steam: true });
    s += jabari(JAB[0], JAB[1], {
      s: JAB[2],
      pose: "sit",
      mood: "joy",
      hat: c.on("hat") ? "#FFE6A8" : false,
      hatBand: GZ.teal,
      look: -1,
      glasses: GZ.coral,
      scarf: GZ.teal,
    });
    s += basket(398, 594, 0.56, {
      color: "#F4D493",
      fill: "oranges",
      count: 3,
    });

    /* front tufts */
    s +=
      desertTuft(214, 594, 0.8) +
      desertTuft(770, 590, 0.9, { flip: true }) +
      desertTuft(590, 596, 0.7);
    s +=
      sparkle(330, 210, 5, "#FFFFFF", 0.7) +
      sparkle(620, 180, 6, "#FFFFFF", 0.8);
    s += ellipse(400, 598, 300, 10, "#FFFFFF", { opacity: 0.12 });
    return s;
  },
  sticker: {
    id: "st-gz-2",
    name: "Nile Sailor",
    draw: () =>
      gizaSheet() +
      circle(100, 100, 82, "#FFE2C6", stroke("#F7B98E", 3)) +
      path(
        "M18 128Q100 112 182 128Q178 170 100 182Q22 170 18 128Z",
        url("gzNileGolden"),
        stroke("#6FB9C9", 3),
      ) +
      sun(150, 52, 16, { mood: false, rays: false }) +
      felucca(96, 150, 0.68, {
        sail: "#FFC2D6",
        stripes: 2,
        stripeColor: GZ.marigold,
        pennant: GZ.coral,
        rider: humphrey(-8, 0, {
          s: 0.42,
          pose: "wave",
          mood: "joy",
          blanket: GZ.violet,
          blanketPattern: "stripes",
          shadow: false,
        }),
      }) +
      sparkle(36, 52, 8, "#FFFFFF") +
      sparkle(170, 110, 6, "#FFFFFF"),
  },
};
