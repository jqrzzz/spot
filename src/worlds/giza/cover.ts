/** Pyramids of Giza — cover, map backdrop and world medal. */
import type { Sticker } from "../../core/types.ts";
import {
  P,
  circle,
  darken,
  defs,
  ellipse,
  linear,
  path,
  polar,
  radial,
  range,
  sparkle,
  stroke,
  url,
} from "../../art/kit.ts";
import {
  birdFlock,
  jabari,
  kiko,
  kito,
  ziggy,
  zuri,
} from "../savanna-safari/characters.ts";
import { caravan, humphrey } from "./characters.ts";
import {
  GZ,
  boulder,
  cloud,
  datePalm,
  desertSky,
  desertTuft,
  farDunes,
  felucca,
  fennec,
  fruitStall,
  gizaDefs,
  gizaPyramids,
  hotAirBalloon,
  ibis,
  oasisPool,
  papyrus,
  pyramid,
  sandGround,
  sandMound,
  sandSparkles,
  streakCloud,
  sun,
  teaTray,
  waterLily,
} from "./props.ts";

/* ------------------------------------------------------------------ cover (800×600) */

export function cover(): string {
  let s = defs(
    gizaDefs(),
    radial("gzcSpot", [
      [0, "#FFF6D6", 0.7],
      [0.55, "#FFEFC4", 0.28],
      [1, "#FFE8B4", 0],
    ]),
  );
  // bright morning sky
  s += desertSky("morning");
  s += sun(684, 92, 42, { mood: "joy" });
  s +=
    streakCloud(160, 70, 180, { color: "#FFFFFF", shade: "#D8ECFF" }) +
    streakCloud(470, 46, 130, {
      color: "#FFFFFF",
      shade: "#D8ECFF",
      opacity: 0.9,
    });
  s += hotAirBalloon(96, 140, 0.38, {
    colors: [GZ.coral, GZ.marigold, GZ.teal, GZ.marigold],
    panels: 8,
  });
  s += birdFlock(500, 120, {
    count: 4,
    s: 0.8,
    style: "silhouette",
    color: "#8C95C8",
    seed: 2,
  });
  // the three great pyramids, big and proud in the middle
  s +=
    farDunes(300, { seed: 3, layer: 0, time: "morning" }) +
    farDunes(318, { seed: 5, height: 42, time: "morning" });
  s += gizaPyramids(196, 326, 0.86, {
    time: "morning",
    gold: true,
    door: true,
  });
  s += sandGround(316, { time: "morning", seed: 9 });
  s += ellipse(400, 470, 340, 120, url("gzcSpot"));
  // the caravan plodding past on the right
  s += caravan(612, 384, {
    count: 3,
    s: 0.36,
    spacing: 130,
    blankets: [GZ.teal, GZ.marigold, GZ.coral],
  });
  // palm oasis on the left
  s += datePalm(110, 418, 120, { dates: 2, flip: true, lean: 6 });
  s += oasisPool(96, 440, 170, 40, { time: "morning", lilies: 2 });
  s += datePalm(30, 450, 190, { dates: 3, lean: 12 });
  // friends
  s += zuri(712, 566, {
    s: 0.84,
    pose: "wave",
    neck: "tilt",
    mood: "joy",
    flip: true,
    bow: GZ.pink,
  });
  s += kiko(560, 574, { s: 0.6, pose: "cheer", mood: "joy" });
  s += kito(206, 576, {
    s: 0.84,
    pose: "wave",
    trunk: "up",
    mood: "joy",
    hat: "#FFE6A8",
    hatBand: GZ.coral,
  });
  s += humphrey(394, 580, {
    s: 1.12,
    pose: "wave",
    mood: "joy",
    blanket: GZ.pink,
    trim: [GZ.marigold, "#FFFFFF"],
    bags: GZ.teal,
    necklace: GZ.coral,
  });
  // sandy front
  s += fennec(500, 590, 0.7, { mood: "happy", look: -1 });
  s +=
    sandMound(60, 616, 220, 44, { time: "morning", flip: true }) +
    sandMound(780, 620, 200, 40, { time: "morning" });
  s +=
    desertTuft(300, 592, 0.9) +
    desertTuft(620, 596, 0.8, { flip: true }) +
    desertTuft(770, 586, 0.9);
  s += sandSparkles(3, 14, { x: 20, y: 380, w: 760, h: 200 });
  s += sparkle(320, 160, 8, "#FFFFFF") + sparkle(600, 200, 7, "#FFFFFF");
  return s;
}

/* ------------------------------------------------------------------ map backdrop (1200×800) */

export function mapArt(): string {
  let s = defs(gizaDefs());
  s += desertSky("day", { w: 1200, h: 800 });
  s += sun(1110, 70, 34, { mood: "happy" });
  s +=
    cloud(230, 70, 0.5) +
    cloud(760, 50, 0.4, { opacity: 0.9 }) +
    cloud(960, 130, 0.3, { opacity: 0.85 });
  s +=
    hotAirBalloon(420, 92, 0.32, {
      colors: [GZ.coral, GZ.marigold, GZ.teal, GZ.marigold],
      panels: 8,
    }) +
    hotAirBalloon(860, 150, 0.24, { colors: [GZ.violet, GZ.pink], panels: 6 });
  s += birdFlock(600, 60, {
    count: 3,
    s: 0.7,
    style: "silhouette",
    color: "#8C95C8",
  });
  // horizon: far dunes and the three pyramids, small and far away
  s +=
    farDunes(236, { w: 1200, seed: 4, layer: 0 }) +
    farDunes(250, { w: 1200, seed: 7, height: 36 });
  s += gizaPyramids(470, 254, 0.5, { gold: true });
  s += sandGround(250, { w: 1200, h: 800, seed: 21, wave: 10 });

  // left edge: the Nile with boats, papyrus and ibises
  const river =
    "M-10 262H120C190 330 150 420 200 500C250 580 230 690 290 810H-10Z";
  s +=
    path(river, url("gzNile"), stroke("#FFFFFF", 10)) +
    path(river, "none", stroke("#7CC7D6", 3));
  s += path(
    "M40 330q14 -6 28 0M90 520q14 -6 28 0M40 700q14 -6 28 0M150 760q14 -6 28 0M20 560q12 -5 24 0",
    "none",
    stroke("#FFFFFF", 3),
  );
  s += datePalm(170, 300, 90, { dates: 1, lean: 6 });
  s += felucca(110, 440, 0.6, {
    sail: "#FFF6E8",
    stripes: 2,
    stripeColor: GZ.coral,
    pennant: GZ.teal,
  });
  s += felucca(86, 640, 0.5, {
    sail: "#FFC2D6",
    stripes: 1,
    stripeColor: GZ.marigold,
    flip: true,
  });
  s +=
    waterLily(150, 560, 0.6, { flower: GZ.pink }) +
    waterLily(60, 750, 0.5, { flower: false });
  s +=
    papyrus(236, 500, 0.8, { stems: 4 }) + papyrus(240, 770, 0.9, { stems: 5 });
  s +=
    ibis(270, 640, 0.7, { pose: "wade" }) +
    ibis(330, 660, 0.66, { pose: "peck", flip: true });
  s += humphrey(360, 790, {
    s: 0.6,
    pose: "wave",
    mood: "joy",
    blanket: GZ.pink,
    trim: [GZ.marigold, "#FFFFFF"],
    bags: GZ.teal,
  });

  // right edge: palm oasis, fruit stall, friends and a camel caravan
  s += caravan(1060, 330, {
    count: 3,
    s: 0.36,
    spacing: 140,
    flip: true,
    blankets: [GZ.teal, GZ.marigold, GZ.coral],
  });
  s += datePalm(1150, 500, 160, { dates: 3, lean: -10, flip: true });
  s += oasisPool(1060, 520, 200, 44, { lilies: 2 });
  s += datePalm(960, 510, 120, { dates: 2 });
  s += fruitStall(1080, 700, 0.72, { oranges: 5, dates: 3, melon: true });
  s += zuri(920, 690, {
    s: 0.6,
    pose: "wave",
    mood: "happy",
    flip: true,
    bow: GZ.pink,
  });
  s += jabari(1000, 790, { s: 0.52, pose: "cheer", mood: "joy" });
  s += boulder(1150, 790, 90, 44, {
    color: "#F3C98F",
    line: GZ.sandLine,
    lichen: false,
  });
  s += kiko(1150, 760, { s: 0.46, pose: "lookout", mood: "happy", look: -1 });
  s += fennec(860, 780, 0.6, { mood: "joy" });

  // bottom centre friends (kept low so the middle stays open)
  s += kito(560, 790, {
    s: 0.56,
    pose: "wave",
    mood: "joy",
    trunk: "up",
    hat: "#FFE6A8",
    hatBand: GZ.coral,
  });
  s += ziggy(680, 794, { s: 0.46, pose: "cheer", mood: "happy" });
  s += teaTray(480, 790, 0.6, { cups: 3 });
  s += pyramid(760, 790, 60, 40, { courses: 3 });
  s +=
    desertTuft(440, 780, 0.9) +
    desertTuft(800, 784, 0.8, { flip: true }) +
    desertTuft(620, 700, 0.7);
  s += sandSparkles(11, 16, { x: 380, y: 420, w: 460, h: 300 });
  return s;
}

/* ------------------------------------------------------------------ medal */

function badgeArt(): string {
  const rib = (side: 1 | -1, col: string) =>
    path(
      `M${100 + side * 12} 140L${100 + side * 44} 192L${100 + side * 30} 186L${100 + side * 22} 198L${100 + side * 2} 148Z`,
      col,
      stroke(darken(col, 0.3), 3.5),
    );
  const scallops = range(18)
    .map((i) => {
      const [x, y] = polar(100, 92, 74, i * 20);
      return circle(x, y, 12, P.gold, stroke(P.goldDeep, 4));
    })
    .join("");
  const fill = range(18)
    .map((i) => {
      const [x, y] = polar(100, 92, 74, i * 20);
      return circle(x, y, 10, P.gold);
    })
    .join("");
  return (
    defs(
      gizaDefs(),
      linear("gzbFace", [
        [0, "#CDEBFF"],
        [0.6, "#FFE9C4"],
        [1, "#FFD9A8"],
      ]),
    ) +
    rib(-1, GZ.coral) +
    rib(1, GZ.teal) +
    scallops +
    circle(100, 92, 72, P.gold) +
    fill +
    circle(100, 92, 64, "#FFE89A", stroke(P.goldDeep, 4)) +
    circle(100, 92, 55, url("gzbFace"), stroke("#E0A866", 3.5)) +
    circle(128, 60, 9, "#FFE38A", stroke("#F2A54A", 2.4)) +
    path("M62 112L88 72L114 112Z", "#F7D08A", stroke(GZ.sandLine, 3)) +
    path("M88 72L114 112H96Z", "#E6AE6A") +
    path("M100 112L120 84L140 112Z", "#F7D08A", stroke(GZ.sandLine, 3)) +
    path("M120 84L140 112H126Z", "#E6AE6A") +
    path(
      "M48 118Q100 104 152 118Q144 140 100 145Q56 140 48 118Z",
      "#FCE3AE",
      stroke(GZ.sandLine, 2.6),
    ) +
    humphrey(100, 146, {
      s: 0.36,
      pose: "wave",
      mood: "joy",
      blanket: GZ.pink,
      trim: [GZ.marigold, "#FFFFFF"],
      shadow: false,
    }) +
    sparkle(36, 40, 8, "#FFF3C8") +
    sparkle(170, 128, 7) +
    sparkle(28, 122, 6)
  );
}

export const badge: Sticker = {
  id: "badge-gz",
  name: "Pyramids of Giza Sun Medal",
  draw: badgeArt,
};
