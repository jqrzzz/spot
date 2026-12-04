/**
 * Pyramids of Giza — the local cast.
 *
 *  - Humphrey — a cuddly camel calf with ONE soft hump (a dromedary), long fluttery lashes, a
 *               curly forelock and a big velvety muzzle. His saddle blanket (colour, pattern,
 *               tassels), saddle bags, bead necklace, sun hat, sunglasses and flower are options.
 * Plus a little desert crowd for counting: grown-up camels walking in a caravan, tied nose to tail
 * (`caravan()` with a `count` option and `caravanPoints()` for the counting badges).
 *
 * The visiting cast (Kito, Zuri, Jabari, Ziggy and Kiko) comes straight from
 * `../savanna-safari/characters.ts`.
 *
 * Every character is drawn around its ground point (0, 0) and placed with `place()`. All faces
 * come from the shared `face()` so Humphrey matches the rest of Little Wonder.
 */
import {
  P,
  circle,
  darken,
  ellipse,
  face,
  g,
  lighten,
  n,
  path,
  puff,
  range,
  rect,
  shine,
  stroke,
} from "../../art/kit.ts";
import type { Mood } from "../../art/kit.ts";
import { flowerPin } from "../savanna-safari/characters.ts";
import { GZ, gshadow, place, toScene } from "./props.ts";

export type HumphreyPose = "stand" | "wave" | "hold" | "cheer" | "sit";
export type BlanketPattern =
  | "stripes"
  | "zigzag"
  | "dots"
  | "diamonds"
  | "plain";

export interface HumphreyOpts {
  s?: number;
  mood?: Mood;
  /** Pupils: -1 looks left, 1 looks right. */
  look?: number;
  flip?: boolean;
  /** 'stand' | 'wave' | 'hold' | 'cheer' | 'sit' (kneeling down, camel style). */
  pose?: HumphreyPose;
  /** Something held in front (local coords, drawn over the body, under the arms). */
  holding?: string;
  shadow?: boolean;
  fur?: string;
  /** Saddle blanket over his hump: colour, pattern and pattern colours. */
  blanket?: string;
  blanketPattern?: BlanketPattern;
  /** Pattern colours [a, b]. */
  trim?: [string, string];
  /** Tassels along the blanket hem (colour), or false. */
  tassels?: string | false;
  /** Saddle bags (colour) hanging at his sides, or false. */
  bags?: string | false;
  /** Bead necklace (bead colour) with a little bell, or false. */
  necklace?: string | false;
  /** Straw sun hat (colour), or false. */
  hat?: string | false;
  hatBand?: string;
  /** Sunglasses (frame colour), or false. */
  shades?: string | false;
  /** Flower by his ear (colour), or false. */
  flower?: string | false;
}

const HUM = {
  fur: "#F2C192",
  line: "#B27A50",
  cream: "#FFF1DE",
  muzzle: "#FBE2C6",
  pad: "#E3AE86",
  tuft: "#D99260",
  ear: "#FFC4C2",
};

/** Hump dome (local): centre, radii. The body hides its lower right part. */
const HUMP = { x: -42, y: -104, rx: 30, ry: 42 };

/* ------------------------------------------------------------------ shared bits */

/** A stroked limb from the shoulder to a round hand/hoof. */
function limb(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  bend: number,
  fill: string,
  line: string,
  hand: string,
  w = 18,
  hr = 8,
): string {
  const d = `M${x0} ${y0}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${x1} ${y1}`;
  return (
    path(d, "none", stroke(line, w)) +
    path(d, "none", stroke(fill, w - 7)) +
    circle(x1, y1, hr, hand, stroke(line, 3))
  );
}

/** Arm end points for a pose: [left, right] as [x0, y0, x1, y1, bend]. */
function armsFor(
  pose: string,
  sy: number,
  sx: number,
): Array<[number, number, number, number, number]> {
  switch (pose) {
    case "wave":
      return [
        [-sx, sy, -sx - 12, sy + 30, -4],
        [sx, sy, sx + 38, sy - 46, 12],
      ];
    case "cheer":
      return [
        [-sx, sy, -sx - 38, sy - 46, -12],
        [sx, sy, sx + 38, sy - 46, 12],
      ];
    case "hold":
      return [
        [-sx, sy, -12, sy + 24, -8],
        [sx, sy, 12, sy + 24, 8],
      ];
    default:
      return [
        [-sx, sy, -sx - 12, sy + 30, -4],
        [sx, sy, sx + 12, sy + 30, 4],
      ];
  }
}

/** A small mood-matching mouth on the muzzle (face()'s own mouth is tucked under it). */
function miniMouth(x: number, y: number, mood: Mood, k = 1): string {
  const st = { ...stroke(P.ink, 2.6 * k), fill: "none" };
  switch (mood) {
    case "joy":
    case "silly":
      return (
        path(
          `M${n(x - 8 * k)} ${n(y)}Q${n(x)} ${n(y + 13 * k)} ${n(x + 8 * k)} ${n(y)}Z`,
          P.ink,
          stroke(P.ink, 1.6 * k),
        ) + ellipse(x, y + 5.4 * k, 4 * k, 2.4 * k, P.tongue)
      );
    case "surprised":
      return ellipse(x, y + 3 * k, 3.6 * k, 4.6 * k, P.ink);
    case "sad":
    case "grumpy":
      return path(
        `M${n(x - 6 * k)} ${n(y + 4 * k)}Q${n(x)} ${n(y - 2 * k)} ${n(x + 6 * k)} ${n(y + 4 * k)}`,
        "none",
        st,
      );
    case "sleepy":
    case "calm":
      return path(
        `M${n(x - 5 * k)} ${n(y)}Q${n(x)} ${n(y + 4 * k)} ${n(x + 5 * k)} ${n(y)}`,
        "none",
        st,
      );
    default:
      return path(
        `M${n(x - 7 * k)} ${n(y)}Q${n(x)} ${n(y + 7 * k)} ${n(x + 7 * k)} ${n(y)}`,
        "none",
        st,
      );
  }
}

/** Blanket corners (local): top-left, top-right, hem-left, hem-right, and the hem sag control point. */
const BL = {
  tl: [HUMP.x - HUMP.rx - 3, HUMP.y + 4] as [number, number],
  tr: [HUMP.x + HUMP.rx + 3, HUMP.y + 4] as [number, number],
  bl: [HUMP.x - HUMP.rx - 4, HUMP.y + 28] as [number, number],
  br: [HUMP.x + HUMP.rx + 2, HUMP.y + 22] as [number, number],
  c: [HUMP.x - 4, HUMP.y + 44] as [number, number],
};

/** Point on the blanket hem (t = 0 at the left edge, 1 at the right end), lifted by `up`. */
function hemAt(t: number, up = 0): [number, number] {
  const { bl: L, br: R, c: C } = BL;
  const u = 1 - t;
  return [
    u * u * L[0] + 2 * u * t * C[0] + t * t * R[0],
    u * u * L[1] + 2 * u * t * C[1] + t * t * R[1] - up,
  ];
}

/** Saddle blanket draped over the hump (its furry crown peeks out on top), with a patterned border, trim and tassels. */
function blanket(
  color: string,
  kind: BlanketPattern,
  trim: [string, string],
  tassels: string | false,
): string {
  const ln = darken(color, 0.38);
  const { tl, tr, bl, br, c } = BL;
  const ry = HUMP.ry - 12;
  const hem = `M${n(bl[0])} ${n(bl[1])}Q${n(c[0])} ${n(c[1])} ${n(br[0])} ${n(br[1])}`;
  const shape = `M${n(tl[0])} ${n(tl[1])}A${HUMP.rx + 3} ${ry} 0 0 1 ${n(tr[0])} ${n(tr[1])}L${n(br[0])} ${n(br[1])}Q${n(c[0])} ${n(c[1])} ${n(bl[0])} ${n(bl[1])}Z`;
  let a = path(shape, color, stroke(ln, 3.4));
  a += path(
    `M${n(tl[0] + 8)} ${n(tl[1] - 10)}A${HUMP.rx - 6} ${ry - 8} 0 0 1 ${n(HUMP.x - 2)} ${n(HUMP.y + 4 - ry + 6)}`,
    "none",
    { ...stroke("#FFFFFF", 3.4), opacity: 0.4 },
  );
  const [c1, c2] = trim;
  const along = (up: number, t0 = 0.04, t1 = 0.96) => {
    let d = "";
    for (let i = 0; i <= 10; i++) {
      const [px, py] = hemAt(t0 + ((t1 - t0) * i) / 10, up);
      d += `${i ? "L" : "M"}${n(px)} ${n(py)}`;
    }
    return d;
  };
  if (kind === "stripes") {
    a += path(along(9), "none", stroke(c1, 5));
    a += path(along(17), "none", stroke(c2, 4.4));
  } else if (kind === "zigzag") {
    let d = "";
    for (let i = 0; i <= 14; i++) {
      const [px, py] = hemAt(0.03 + (0.94 * i) / 14, i % 2 ? 18 : 7);
      d += `${i ? "L" : "M"}${n(px)} ${n(py)}`;
    }
    a += path(d, "none", stroke(c1, 4.4));
    a += path(along(24, 0.06, 0.94), "none", {
      ...stroke(c2, 3),
      opacity: 0.9,
    });
  } else if (kind === "dots") {
    for (let i = 0; i < 6; i++) {
      const [px, py] = hemAt(0.08 + i * 0.17, 12);
      a += circle(
        px,
        py,
        4.4,
        i % 2 ? c2 : c1,
        stroke(darken(i % 2 ? c2 : c1, 0.3), 1.4),
      );
    }
  } else if (kind === "diamonds") {
    for (let i = 0; i < 6; i++) {
      const [px, py] = hemAt(0.08 + i * 0.17, 13);
      const cc = i % 2 ? c2 : c1;
      a += path(
        `M${n(px)} ${n(py - 7)}L${n(px + 5.4)} ${n(py)}L${n(px)} ${n(py + 7)}L${n(px - 5.4)} ${n(py)}Z`,
        cc,
        stroke(darken(cc, 0.3), 1.4),
      );
    }
  }
  // trim along the hem
  a += path(hem, "none", stroke(ln, 8)) + path(hem, "none", stroke(c1, 4));
  if (tassels) {
    const tl2 = darken(tassels, 0.35);
    for (const t of [0.02, 0.18, 0.34, 0.5]) {
      const [tx, ty] = hemAt(t);
      a +=
        path(`M${n(tx)} ${n(ty + 2)}V${n(ty + 8)}`, "none", stroke(tl2, 2)) +
        path(
          `M${n(tx)} ${n(ty + 6)}L${n(tx - 4.4)} ${n(ty + 17)}H${n(tx + 4.4)}Z`,
          tassels,
          stroke(tl2, 1.6),
        );
    }
  }
  return a;
}

/** A little saddle bag centred on (cx, cy) with a flap and a button. */
function saddleBag(cx: number, cy: number, color: string): string {
  const ln = darken(color, 0.38);
  return (
    rect(cx - 13, cy - 15, 26, 30, 8, color, stroke(ln, 3)) +
    path(
      `M${cx - 13} ${cy - 5}Q${cx} ${cy + 5} ${cx + 13} ${cy - 5}V${cy - 9}Q${cx + 13} ${cy - 15} ${cx + 7} ${cy - 15}H${cx - 7}Q${cx - 13} ${cy - 15} ${cx - 13} ${cy - 9}Z`,
      darken(color, 0.12),
      stroke(ln, 2.6),
    ) +
    circle(cx, cy + 1, 3, GZ.marigold, stroke(darken(GZ.marigold, 0.35), 1.4)) +
    path(`M${cx - 8} ${cy + 9}H${cx + 8}`, "none", {
      ...stroke(lighten(color, 0.4), 2.4),
      opacity: 0.8,
    })
  );
}

/** Long camel eyelashes at the outer corners of the eyes. */
function lashes(
  cx: number,
  y: number,
  gap: number,
  mood: Mood,
  k: number,
): string {
  const closed = mood === "joy" || mood === "calm" || mood === "sleepy";
  let d = "";
  for (const side of [-1, 1]) {
    if (mood === "wink" && side > 0) continue;
    const ex = cx + side * (gap + 6 * k);
    if (closed) {
      const ey = y + (mood === "sleepy" ? -1 : 2.5) * k;
      d += `M${n(ex)} ${n(ey)}l${n(side * 5 * k)} ${n(-1 * k)}M${n(ex - side * 1 * k)} ${n(ey + 1.5 * k)}l${n(side * 4.5 * k)} ${n(3 * k)}`;
    } else {
      const ey = y - 5 * k;
      d += `M${n(ex)} ${n(ey)}l${n(side * 5 * k)} ${n(-4 * k)}M${n(ex - side * 2.6 * k)} ${n(ey - 2.6 * k)}l${n(side * 2.6 * k)} ${n(-5 * k)}M${n(ex + side * 1 * k)} ${n(ey + 3.2 * k)}l${n(side * 5.6 * k)} ${n(-0.6 * k)}`;
    }
  }
  return path(d, "none", stroke(P.ink, 2.2 * k));
}

/* ------------------------------------------------------------------ Humphrey the camel calf */

/**
 * Humphrey the camel calf (≈ 215 tall at s = 1 to his forelock, ≈ 150 wide with his hump).
 * Ground point between his padded feet. His one soft hump peeks up behind his left shoulder
 * (as you look at him; flip to swap) under a patterned saddle blanket.
 */
export function humphrey(x: number, y: number, o: HumphreyOpts = {}): string {
  const s = o.s ?? 1;
  const fur = o.fur ?? HUM.fur;
  const L = o.fur ? darken(fur, 0.38) : HUM.line;
  const pose = o.pose ?? "stand";
  const sit = pose === "sit";
  const mood = o.mood ?? "happy";
  const dy = sit ? 26 : 0;
  let a = o.shadow === false ? "" : gshadow(0, 0, 62, 10, 0.2);
  let b = "";
  // tail
  b +=
    path("M-34 -42Q-54 -42 -58 -24", "none", stroke(L, 7)) +
    path("M-34 -42Q-54 -42 -58 -24", "none", stroke(fur, 3.2)) +
    ellipse(-58, -19, 4.6, 7.5, HUM.tuft, stroke(L, 2));
  // legs with knobbly knees and wide padded feet
  if (!sit) {
    for (const lx of [-1, 1]) {
      const x0 = lx < 0 ? -32 : 8;
      b += path(
        `M${x0} -46V-8Q${x0} 0 ${x0 + 12} 0Q${x0 + 24} 0 ${x0 + 24} -8V-46Z`,
        fur,
        stroke(L, 3.5),
      );
      b += path(`M${x0 + 5} -27Q${x0 + 12} -21 ${x0 + 19} -27`, "none", {
        ...stroke(L, 2.2),
        opacity: 0.55,
      });
      b += path(
        `M${x0 - 4} 1Q${x0 - 4} -9 ${x0 + 12} -9Q${x0 + 28} -9 ${x0 + 28} 1Z`,
        HUM.pad,
        stroke(L, 2.8),
      );
      b += path(`M${x0 + 12} -8V0`, "none", stroke(L, 2.2));
    }
  }
  // the hump behind the body, with its saddle blanket
  b += ellipse(HUMP.x, HUMP.y, HUMP.rx, HUMP.ry, fur, stroke(L, 4));
  b += shine(HUMP.x - 8, HUMP.y - HUMP.ry + 9, 8, 4, -20, 0.5);
  b += blanket(
    o.blanket ?? GZ.coral,
    o.blanketPattern ?? "zigzag",
    o.trim ?? [GZ.marigold, "#FFFFFF"],
    o.tassels === undefined ? GZ.marigold : o.tassels,
  );
  if (o.bags) b += saddleBag(50, -68, o.bags);
  // body
  b += path(
    "M-42 -32C-52 -76 -32 -110 0 -110C32 -110 52 -76 42 -32Q0 -16 -42 -32Z",
    fur,
    stroke(L, 4),
  );
  b += ellipse(0, -64, 22, 26, HUM.cream);
  b += shine(-24, -86, 8, 5, -30, 0.4);
  if (o.bags) {
    const [hx, hy] = hemAt(0.2);
    b +=
      path(
        `M${n(hx)} ${n(hy)}L-68 -70`,
        "none",
        stroke(darken(o.bags, 0.4), 3),
      ) + saddleBag(-68, -56, o.bags);
  }
  if (o.holding) b += o.holding;
  const armPose = sit ? "stand" : pose;
  for (const [x0, y0, x1, y1, bd] of armsFor(armPose, -94, 32)) {
    b += limb(x0, y0, x1, y1, bd, fur, L, HUM.pad, 20, 9);
    b += path(`M${x1} ${y1 + 3}V${y1 + 9}`, "none", stroke(L, 2));
  }
  // neck
  b += path(
    "M-18 -102C-20 -118 -17 -128 -15 -136H15C17 -128 20 -118 18 -102Z",
    fur,
    stroke(L, 3.6),
  );
  b += ellipse(0, -118, 9, 13, HUM.cream);
  if (o.necklace) {
    const nc = o.necklace;
    const pts = range(7).map((i) => {
      const t = i / 6;
      const xx = -17 + 34 * t;
      return [xx, -116 + (1 - Math.pow((xx / 17) ** 2, 1)) * 8] as [
        number,
        number,
      ];
    });
    b += path(`M-18 -116Q0 -100 18 -116`, "none", stroke(darken(nc, 0.4), 2));
    pts.forEach(
      ([px, py], i) =>
        (b += circle(
          px,
          py,
          4.2,
          i % 2 ? "#FFFFFF" : nc,
          stroke(darken(nc, 0.4), 1.6),
        )),
    );
    b +=
      path("M0 -106V-100", "none", stroke(darken(GZ.gold, 0.4), 2)) +
      path(
        "M-6 -92Q-6 -101 0 -101Q6 -101 6 -92Z",
        GZ.gold,
        stroke(GZ.goldDeep, 2),
      ) +
      circle(0, -91, 2, GZ.goldDeep);
  }
  // ears
  for (const side of [-1, 1]) {
    b += path(
      `M${side * 22} -196Q${side * 48} -214 ${side * 46} -196Q${side * 40} -184 ${side * 24} -186Z`,
      fur,
      stroke(L, 3.2),
    );
    b += path(
      `M${side * 27} -195Q${side * 42} -206 ${side * 41} -196Q${side * 37} -190 ${side * 28} -191Z`,
      HUM.ear,
    );
  }
  // head: round crown and a long velvety muzzle
  const head =
    "M-30 -178C-32 -202 -16 -212 0 -212C16 -212 32 -202 30 -178C29 -168 26 -164 26 -156C26 -138 16 -126 0 -126C-16 -126 -26 -138 -26 -156C-26 -164 -29 -168 -30 -178Z";
  b += path(head, fur, stroke(L, 4));
  b += shine(-17, -197, 9, 5, -25, 0.5);
  b += face({
    x: 0,
    y: -184,
    s: 1,
    mood,
    look: o.look,
    gap: 13.5,
    blush: "#FF9DA8",
  });
  b += path(
    "M-24 -154C-25 -170 -13 -177 0 -177C13 -177 25 -170 24 -154C24 -138 14 -128 0 -128C-14 -128 -24 -138 -24 -154Z",
    HUM.muzzle,
  );
  b += path(
    "M-23 -160C-22 -171 -12 -177 0 -177C12 -177 22 -171 23 -160",
    "none",
    { ...stroke(darken(HUM.muzzle, 0.22), 2.2), opacity: 0.6 },
  );
  b += path(head, "none", stroke(L, 4));
  b +=
    ellipse(-8, -158, 2.6, 4.4, darken(HUM.muzzle, 0.45), {
      transform: "rotate(-30 -8 -158)",
    }) +
    ellipse(8, -158, 2.6, 4.4, darken(HUM.muzzle, 0.45), {
      transform: "rotate(30 8 -158)",
    });
  b += path("M0 -152V-146", "none", {
    ...stroke(darken(HUM.muzzle, 0.4), 2),
    opacity: 0.7,
  });
  b += miniMouth(0, -143, mood, 1);
  if (!o.shades) b += lashes(0, -184, 13.5, mood, 1);
  // curly forelock
  if (!o.hat)
    b +=
      puff(
        [
          [-9, -211, 7],
          [1, -216, 8],
          [11, -210, 6.5],
        ],
        HUM.tuft,
        darken(HUM.tuft, 0.3),
        3,
      ) +
      path("M-2 -220Q2 -223 6 -219", "none", {
        ...stroke(lighten(HUM.tuft, 0.4), 2.4),
        opacity: 0.8,
      });
  if (o.shades) {
    const sc = o.shades;
    for (const side of [-1, 1])
      b +=
        ellipse(side * 13.5, -184, 11, 8.6, "#6A5890", stroke(sc, 3.2)) +
        path(`M${side * 13.5 - 6} -186l5 -4`, "none", {
          ...stroke("#FFFFFF", 2),
          opacity: 0.8,
        });
    b += path("M-3 -186Q0 -189 3 -186", "none", stroke(sc, 3));
  }
  if (o.flower) b += flowerPin(-32, -204, 8, o.flower);
  if (o.hat) {
    const hc = o.hat;
    const hl = darken(hc, 0.38);
    b += path(
      "M-50 -204Q-48 -216 0 -216Q48 -216 50 -204Q40 -196 0 -197Q-40 -196 -50 -204Z",
      hc,
      stroke(hl, 3.2),
    );
    b += path("M-26 -210C-27 -236 27 -236 26 -210Z", hc, stroke(hl, 3.2));
    b += path(
      "M-26 -212Q0 -206 26 -212",
      "none",
      stroke(o.hatBand ?? GZ.coral, 5),
    );
    b += path("M-16 -226Q-8 -232 2 -232", "none", {
      ...stroke("#FFFFFF", 3),
      opacity: 0.6,
    });
    b += path("M-40 -204Q-30 -201 -18 -201M18 -201Q30 -201 40 -204", "none", {
      ...stroke(hl, 1.8),
      opacity: 0.4,
    });
  }
  a += sit ? g(b, { transform: `translate(0 ${dy})` }) : b;
  if (sit) {
    for (const side of [-1, 1]) {
      a +=
        ellipse(side * 24, -9, 19, 12, fur, stroke(L, 3.5)) +
        ellipse(side * 24, -7, 12, 7, lighten(fur, 0.3));
      a += path(
        `M${side * 24 - 13} -1Q${side * 24} -7 ${side * 24 + 13} -1Q${side * 24} 4 ${side * 24 - 13} -1Z`,
        HUM.pad,
        stroke(L, 2.4),
      );
    }
  }
  return place(a, x, y, s, o.flip);
}

/** Scene centre of Humphrey's hump (handy for hit areas). Same args as humphrey(). */
export function humphreyHump(
  x: number,
  y: number,
  o: Pick<HumphreyOpts, "s" | "flip" | "pose"> = {},
): [number, number] {
  return toScene(
    x,
    y,
    o.s ?? 1,
    o.flip,
    HUMP.x - 6,
    HUMP.y + (o.pose === "sit" ? 26 : 0),
  );
}

/* ------------------------------------------------------------------ caravan camels */

export type CamelLoad = "none" | "bags" | "jars";

export interface CamelOpts {
  fur?: string;
  /** Saddle blanket colour, or false. */
  blanket?: string | false;
  /** Blanket border and tassel colour. */
  hem?: string;
  load?: CamelLoad;
  loadColor?: string;
  flip?: boolean;
  /** Head down, nibbling. */
  graze?: boolean;
  sleepy?: boolean;
}

/** Where the muzzle tip is (local), for lead ropes. */
const CAMEL_NOSE: [number, number] = [120, -132];
/** Where the lead rope ties on at the back (local). */
const CAMEL_TAIL: [number, number] = [-50, -94];

/** A grown-up camel walking, side view facing right, hooves on (x, base). ≈ 175 wide × 170 tall at s = 1. */
export function camel(
  x: number,
  base: number,
  s: number,
  o: CamelOpts = {},
): string {
  const fur = o.fur ?? "#EBBC8C";
  const L = darken(fur, 0.4);
  const far = darken(fur, 0.1);
  let a = gshadow(0, 0, 66, 7, 0.16);
  const leg = (lx: number, c: string, step: number) => {
    const d = `M${lx} -84L${lx + 2 + step} -42L${lx + step * 2} -8`;
    return (
      path(d, "none", stroke(L, 15)) +
      path(d, "none", stroke(c, 9.5)) +
      circle(lx + 2 + step, -42, 6.4, c, stroke(L, 2.6)) +
      path(
        `M${lx + step * 2 - 10} 0Q${lx + step * 2 - 10} -9 ${lx + step * 2 + 1} -9Q${lx + step * 2 + 12} -9 ${lx + step * 2 + 12} 0Z`,
        darken(c, 0.08),
        stroke(L, 2.4),
      )
    );
  };
  a += leg(-34, far, 3) + leg(30, far, -3);
  // tail
  a +=
    path("M-50 -94Q-62 -82 -58 -62", "none", stroke(L, 6)) +
    path("M-50 -94Q-62 -82 -58 -62", "none", stroke(fur, 2.4)) +
    ellipse(-58, -58, 4.4, 7.4, darken(fur, 0.25), stroke(L, 1.8));
  // body with its single hump
  const body =
    "M-52 -90C-56 -106 -44 -116 -30 -114C-26 -144 2 -154 16 -132C22 -122 34 -114 44 -110C56 -104 58 -88 50 -78C42 -66 -38 -64 -48 -74C-52 -78 -52 -84 -52 -90Z";
  a += path(body, fur, stroke(L, 3.6));
  a += path(
    "M-40 -76C-20 -70 20 -70 44 -80C30 -68 -26 -66 -40 -76Z",
    lighten(fur, 0.25),
  );
  // saddle blanket over the hump, hanging down the flank
  if (o.blanket) {
    const bc = o.blanket;
    const bl = darken(bc, 0.38);
    const hem = o.hem ?? "#FFFFFF";
    const d =
      "M-30 -114C-26 -142 2 -152 16 -132C20 -126 24 -120 26 -114L28 -86Q-4 -80 -36 -86L-33 -110Z";
    a += path(d, bc, stroke(bl, 3));
    a +=
      path("M-34 -94Q-4 -88 27 -94", "none", stroke(hem, 4.4)) +
      path("M-33 -102Q-4 -96 27 -102", "none", {
        ...stroke(lighten(bc, 0.45), 3),
        opacity: 0.9,
      });
    a += path("M-20 -128Q-6 -142 8 -136", "none", {
      ...stroke("#FFFFFF", 3.4),
      opacity: 0.5,
    });
    for (const tx of [-30, -14, 2, 18])
      a +=
        path(`M${tx} -84V-80`, "none", stroke(bl, 1.8)) +
        path(
          `M${tx} -82l-3.4 10h6.8Z`,
          hem === "#FFFFFF" ? GZ.marigold : hem,
          stroke(bl, 1.4),
        );
  } else a += shine(-12, -134, 9, 4, -30, 0.45);
  // loads hanging on the flank
  const load = o.load ?? "none";
  const lc = o.loadColor ?? GZ.teal;
  if (load === "bags")
    a +=
      rect(30, -112, 24, 26, 7, lc, stroke(darken(lc, 0.38), 2.6)) +
      path("M30 -104Q42 -98 54 -104", "none", stroke(darken(lc, 0.38), 2.2)) +
      circle(
        42,
        -100,
        2.6,
        GZ.marigold,
        stroke(darken(GZ.marigold, 0.35), 1.2),
      );
  else if (load === "jars") {
    const jc = "#F4AE8E";
    const jl = darken(jc, 0.4);
    a += path("M36 -112L42 -106", "none", stroke(GZ.woodLine, 2.4));
    a +=
      path(
        "M34 -106H48V-102Q56 -98 54 -88Q52 -78 41 -78Q30 -78 28 -88Q26 -98 34 -102Z",
        jc,
        stroke(jl, 2.4),
      ) + path("M29 -92H53", "none", stroke(lc, 3.4));
  }
  a += leg(-24, fur, -3) + leg(40, fur, 3);
  // neck + head
  let h = "";
  const nd = "M34 -104C56 -104 66 -118 72 -140";
  h += path(nd, "none", stroke(L, 26)) + path(nd, "none", stroke(fur, 19));
  h += path("M44 -96C58 -98 66 -108 70 -122", "none", {
    ...stroke(lighten(fur, 0.3), 4.4),
    opacity: 0.8,
  });
  let hd = "";
  hd +=
    path("M76 -156Q70 -168 80 -168Q86 -162 83 -154Z", fur, stroke(L, 2.4)) +
    path("M78 -158Q76 -164 80 -164Q82 -161 81 -157Z", "#FFC4C2");
  hd += path(
    "M70 -146C70 -160 84 -164 96 -158C106 -154 114 -146 114 -138C114 -130 106 -126 98 -128C88 -130 72 -134 70 -146Z",
    fur,
    stroke(L, 2.8),
  );
  hd += path(
    "M98 -150C108 -148 114 -142 114 -136C114 -130 106 -126 98 -128C94 -134 94 -144 98 -150Z",
    lighten(fur, 0.32),
  );
  hd +=
    ellipse(108, -142, 2, 1.4, L) +
    path("M103 -131Q108 -128 112 -132", "none", stroke(P.ink, 1.8));
  hd += o.sleepy
    ? path("M84 -149q4 4 8 0", "none", stroke(P.ink, 2.2))
    : circle(88, -148, 3.4, P.ink) + circle(89.2, -149.4, 1.2, "#FFFFFF");
  hd += path(
    "M84 -152l-3 -3.4M87 -153l-1 -4.4M90.4 -152.6l1 -4.2",
    "none",
    stroke(P.ink, 1.5),
  );
  hd += ellipse(93, -139, 4, 2.4, P.blush, { opacity: 0.6 });
  hd += shine(80, -154, 4, 2, -20, 0.6);
  h += g(hd, {
    transform: "translate(72 -142) scale(1.22) translate(-72 142)",
  });
  a += o.graze ? g(h, { transform: "rotate(46 44 -104)" }) : h;
  return place(a, x, base, s, !!o.flip);
}

/** Ground points of a caravan line led from (x, base) (the leader first). */
function caravanFeet(
  x: number,
  base: number,
  count: number,
  s: number,
  spacing: number,
  flip?: boolean,
): Array<[number, number]> {
  const dir = flip ? -1 : 1;
  return range(count).map(
    (i) =>
      [x - dir * i * spacing * s, base + (i % 2 ? 3 : 0) * s] as [
        number,
        number,
      ],
  );
}

/**
 * A caravan of `count` grown-up camels walking in a line, tied nose to tail, led from (x, base)
 * (walking right; flip to walk left). Blanket colours and loads cycle through the lists.
 */
export function caravan(
  x: number,
  base: number,
  o: {
    count?: number;
    s?: number;
    spacing?: number;
    flip?: boolean;
    blankets?: string[];
    loads?: CamelLoad[];
    hem?: string;
  } = {},
): string {
  const s = o.s ?? 1;
  const sp = o.spacing ?? 150;
  const feet = caravanFeet(x, base, o.count ?? 3, s, sp, o.flip);
  const cols = o.blankets ?? GZ.brights;
  const loads = o.loads ?? ["bags", "jars", "none"];
  let out = "";
  // draw from the back of the line to the leader
  for (let i = feet.length - 1; i >= 0; i--) {
    const [px, py] = feet[i];
    out += camel(px, py, s, {
      flip: o.flip,
      blanket: cols[i % cols.length],
      load: loads[i % loads.length],
      loadColor: cols[(i + 2) % cols.length],
      hem: o.hem,
    });
    if (i > 0) {
      const [lx, ly] = feet[i - 1];
      const [ax, ay] = toScene(px, py, s, o.flip, CAMEL_NOSE[0], CAMEL_NOSE[1]);
      const [bx, by] = toScene(lx, ly, s, o.flip, CAMEL_TAIL[0], CAMEL_TAIL[1]);
      out += path(
        `M${n(ax)} ${n(ay)}Q${n((ax + bx) / 2)} ${n(Math.max(ay, by) + 16 * s)} ${n(bx)} ${n(by)}`,
        "none",
        stroke("#A87A52", Math.max(1.8, 2.6 * s)),
      );
    }
  }
  return out;
}

/** Hump centres of a caravan (for counting badges). Same args as caravan(). */
export function caravanPoints(
  x: number,
  base: number,
  o: { count?: number; s?: number; spacing?: number; flip?: boolean } = {},
): Array<[number, number]> {
  const s = o.s ?? 1;
  return caravanFeet(x, base, o.count ?? 3, s, o.spacing ?? 150, o.flip).map(
    ([px, py]) => toScene(px, py, s, o.flip, -6, -126),
  );
}

export { P };
