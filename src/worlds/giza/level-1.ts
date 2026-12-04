/**
 * Level 1 — Camel Ride to the Pyramids.
 * The world's first and gentlest picture: a sunny morning on the golden sand. A little caravan
 * of camels plods towards the three great pyramids, date palms shade a blue oasis, and
 * Humphrey the camel calf waves hello. Kito has come along in his sun hat, Kiko keeps a lookout
 * from her rock and a fennec fox peeps out of its burrow.
 * Practises colours, size, feelings, counting, left & right and position.
 */
import type { Level, Point } from "../../core/types.ts";
import {
  circle,
  ellipse,
  face,
  n,
  path,
  sparkle,
  stroke,
  url,
} from "../../art/kit.ts";
import { birdFlock, kiko, kito } from "../savanna-safari/characters.ts";
import { caravan, caravanPoints, humphrey } from "./characters.ts";
import {
  GZ,
  boulder,
  burrow,
  datePalm,
  desertSky,
  desertTuft,
  farDunes,
  fennec,
  gizaPyramids,
  gizaSheet,
  hoofPrints,
  hotAirBalloon,
  oasisPool,
  sandGround,
  sandMound,
  sandSparkles,
  streakCloud,
  sun,
  waterLily,
} from "./props.ts";

/* ------------------------------------------------------------------ layout */

/** Where the far dunes meet the golden sand. */
const HORIZON = 274;
/** The three pyramids: foot of the big one, scale. */
const TRIO: [number, number, number] = [236, 278, 0.66];
/** The morning sun (centre, radius). */
const SUN: [number, number, number] = [710, 92, 48];
/** The balloon drifting over the desert (envelope centre); it is bigger in the changed picture. */
const BALLOON: [number, number] = [538, 118];
/** The caravan's leader (front hooves), scale and spacing. A fourth camel joins in the changed picture. */
const CARAVAN = { x: 612, base: 382, s: 0.5, spacing: 160 } as const;
const camelPts = (count: number): Point[] =>
  caravanPoints(CARAVAN.x, CARAVAN.base, {
    count,
    s: CARAVAN.s,
    spacing: CARAVAN.spacing,
  }).map(([x, y]) => [n(x), n(y)] as Point);
/** Humphrey waving hello (ground point, scale). */
const HUM: [number, number, number] = [236, 578, 1.04];
/** Kito in his sun hat. */
const KITO: [number, number, number] = [452, 586, 0.86];
/** Kiko's lookout rock: x, base, width, height. */
const ROCK: [number, number, number, number] = [722, 482, 120, 58];
/** The fennec's burrow. */
const BURROW: [number, number] = [624, 566];

/* ------------------------------------------------------------------ level */

export const level1: Level = {
  id: "gz-1",
  title: "Camel Ride to the Pyramids",
  findCount: 3,
  bigCount: 6,
  differences: [
    {
      id: "blanket",
      kind: "color",
      theme: "colors",
      hit: { type: "rect", x: 150, y: 426, w: 140, h: 112 },
      label: "Pink or blue blanket?",
      say: "Humphrey wears a pink blanket… and now a blue one!",
    },
    {
      id: "balloon",
      kind: "size",
      theme: "size",
      hit: { type: "circle", cx: BALLOON[0], cy: BALLOON[1] + 14, r: 78 },
      label: "Small or big balloon?",
      say: "A small balloon… and a big balloon floating by!",
    },
    {
      id: "sun",
      kind: "expression",
      theme: "emotions",
      hit: { type: "circle", cx: SUN[0], cy: SUN[1], r: 54 },
      label: "Sleepy sun or loving sun?",
      say: "The sun is still sleepy… and now it has heart eyes!",
    },
    {
      id: "camels",
      kind: "count",
      theme: "counting",
      hit: { type: "rect", x: 318, y: 284, w: 336, h: 102 },
      label: "3 camels and 4 camels",
      say: "Three camels… and four camels on the way to the pyramids!",
      count: { a: camelPts(3), b: camelPts(4) },
    },
    {
      id: "kiko",
      kind: "direction",
      theme: "left-right",
      hit: { type: "rect", x: 666, y: 308, w: 118, h: 146 },
      label: "Kiko looks left or right?",
      say: "Kiko looks one way… and then the other way!",
    },
    {
      id: "hat",
      kind: "remove",
      theme: "memory",
      hit: { type: "rect", x: 386, y: 398, w: 120, h: 68 },
      label: "Hat or no hat?",
      say: "Kito wears his sun hat… and now his head is bare!",
    },
    // replay extra
    {
      id: "fennec",
      kind: "position",
      theme: "position",
      hit: { type: "rect", x: 572, y: 466, w: 104, h: 112 },
      label: "Fox in or out?",
      say: "The fennec peeps out of its burrow… and now it sits outside!",
    },
  ],
  draw(c) {
    let s = gizaSheet();

    /* sunny morning sky */
    s += desertSky("morning");
    s += sun(SUN[0], SUN[1], SUN[2], { mood: false });
    s += face({
      x: SUN[0],
      y: SUN[1] - 4,
      s: 2.05,
      mood: c.pick("sun", "sleepy", "love"),
      blush: "#FF8F7A",
      gap: 11,
    });
    s +=
      streakCloud(250, 60, 170, { color: "#FFFFFF", shade: "#D8ECFF" }) +
      streakCloud(80, 130, 110, {
        color: "#FFFFFF",
        shade: "#D8ECFF",
        opacity: 0.9,
      }) +
      streakCloud(600, 190, 120, {
        color: "#FFFFFF",
        shade: "#D8ECFF",
        opacity: 0.85,
      });
    s += hotAirBalloon(BALLOON[0], BALLOON[1], c.pick("balloon", 0.34, 0.56), {
      colors: [GZ.coral, GZ.marigold, GZ.teal, GZ.marigold],
      panels: 8,
    });
    s += birdFlock(372, 70, {
      count: 3,
      s: 0.7,
      style: "silhouette",
      color: "#8C95C8",
      seed: 4,
    });
    s +=
      sparkle(40, 40, 6, "#FFFFFF", 0.8) + sparkle(380, 150, 5, "#FFFFFF", 0.7);

    /* the far desert and the three great pyramids */
    s +=
      farDunes(HORIZON - 14, { layer: 0, seed: 3, time: "morning" }) +
      farDunes(HORIZON, { seed: 5, height: 40, time: "morning" });
    s += gizaPyramids(TRIO[0], TRIO[1], TRIO[2], {
      time: "morning",
      gold: true,
    });
    s += sandGround(HORIZON - 6, { time: "morning", seed: 7 });

    /* the oasis on the left */
    s += datePalm(118, 330, 118, { dates: 2, flip: true, lean: 6 });
    s += oasisPool(112, 356, 190, 42, { time: "morning", lilies: 2 });
    s += waterLily(160, 358, 0.5, { flower: GZ.pink });
    s += datePalm(34, 366, 176, { dates: 3, lean: 12 });
    s += desertTuft(214, 368, 0.7, { green: true, flip: true });

    /* the caravan plodding towards the pyramids */
    s += hoofPrints(CARAVAN.x + 70, CARAVAN.base + 6, {
      count: 4,
      dx: 26,
      dy: 2,
      s: 0.7,
    });
    s += caravan(CARAVAN.x, CARAVAN.base, {
      count: c.pick("camels", 3, 4),
      s: CARAVAN.s,
      spacing: CARAVAN.spacing,
      blankets: [GZ.teal, GZ.marigold, GZ.coral, GZ.violet],
      loads: ["bags", "jars", "none", "bags"],
    });

    /* Kiko's lookout rock on the right */
    s += boulder(ROCK[0], ROCK[1], ROCK[2], ROCK[3], {
      color: "#F3C98F",
      line: GZ.sandLine,
      lichen: false,
    });
    s += kiko(ROCK[0] - 4, ROCK[1] - ROCK[3] + 10, {
      s: 0.78,
      pose: "lookout",
      mood: "happy",
      flip: c.on("kiko"),
      look: c.pick("kiko", -1, 1),
    });
    s += desertTuft(668, 486, 0.8) + desertTuft(786, 490, 0.7, { flip: true });

    /* sandy front: a soft dune, sparkles and little tufts */
    s += sandMound(700, 604, 300, 66, { time: "morning" });
    s += sandMound(60, 610, 220, 46, { time: "morning", flip: true });
    s += sandSparkles(9, 14, { x: 20, y: 400, w: 760, h: 180 });

    /* the fennec and its burrow */
    s += burrow(BURROW[0], BURROW[1], 1);
    s += c.on("fennec")
      ? fennec(BURROW[0] + 6, BURROW[1] - 12, 0.86, { mood: "joy", look: -1 })
      : fennec(BURROW[0], BURROW[1] - 2, 0.86, {
          peek: true,
          mood: "happy",
          look: -1,
        });

    /* Humphrey says hello */
    s += humphrey(HUM[0], HUM[1], {
      s: HUM[2],
      pose: "wave",
      mood: "joy",
      blanket: c.pick("blanket", GZ.pink, GZ.lapis),
      trim: [GZ.marigold, "#FFFFFF"],
      bags: GZ.teal,
      necklace: GZ.coral,
    });

    /* Kito in his sun hat */
    s += kito(KITO[0], KITO[1], {
      s: KITO[2],
      pose: "stand",
      trunk: "curl",
      mood: "happy",
      look: -1,
      hat: c.on("hat") ? false : "#FFE6A8",
      hatBand: GZ.coral,
      scarf: GZ.teal,
    });

    /* tufts in the front corners */
    s +=
      desertTuft(330, 590, 0.9) +
      desertTuft(560, 596, 0.8, { flip: true }) +
      desertTuft(784, 586, 0.9);
    s += ellipse(400, 598, 300, 10, "#FFFFFF", { opacity: 0.12 });
    return s;
  },
  sticker: {
    id: "st-gz-1",
    name: "Hello Humphrey",
    draw: () =>
      gizaSheet() +
      circle(100, 104, 84, url("svSunGlow")) +
      circle(100, 100, 70, "#FFF3C8", {
        ...stroke("#FFD27A", 3),
        opacity: 0.9,
      }) +
      path("M34 112L72 62L104 112Z", "#F7D08A", stroke(GZ.sandLine, 3)) +
      path("M72 62L104 112H84Z", "#E6AE6A") +
      path("M96 112L128 72L160 112Z", "#F7D08A", stroke(GZ.sandLine, 3)) +
      path("M128 72L160 112H142Z", "#E6AE6A") +
      path(
        "M18 150Q100 118 182 150Q176 182 100 188Q24 182 18 150Z",
        "#FCE3AE",
        stroke(GZ.sandLine, 3),
      ) +
      humphrey(100, 184, {
        s: 0.66,
        pose: "wave",
        mood: "joy",
        blanket: GZ.pink,
        trim: [GZ.marigold, "#FFFFFF"],
        necklace: GZ.coral,
      }) +
      sparkle(30, 44, 9, "#FFF3C8") +
      sparkle(172, 40, 7, "#FFF3C8") +
      sparkle(178, 132, 6, "#FFFFFF"),
  },
};
