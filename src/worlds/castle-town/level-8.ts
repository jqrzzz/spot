/**
 * Level 8 — The Castle Courtyard.
 * Inside the castle walls it is training day! Waddles practises with his wooden sword on a
 * friendly straw dummy while Ember tries to puff perfect little clouds, and Tock times them both
 * with his clock. Biscotti and Flora cheer from the battlements, pigeons strut across the
 * cobbles, shields and banners hang on the walls and pennants fly from every tower.
 * Practises colours, counting (shields), shapes, patterns, feelings, position and left & right.
 */
import type { Level, Point } from '../../core/types.ts';
import { circle, darken, defs, ellipse, face, heart, lighten, n, path, rect, rng, shine, sparkle, stroke, url } from '../../art/kit.ts';
import type { Mood } from '../../art/kit.ts';
import { biscotti, ember, flora, pigeon, tock, waddles } from './characters.ts';
import { T, castle, castleTownDefs, castleWall, cloud, cobbles, emblem, flag, place, shield, sky, sun, tshadow } from './props.ts';
import type { Emblem } from './props.ts';

/* ------------------------------------------------------------------ layout */

const WALL_BASE = 330;
const WALL_H = 116;
const WALL_TOP = WALL_BASE - WALL_H;

/** Corner towers: centre x, half width, body top. */
const TOWER_L: [number, number, number] = [52, 40, 168];
const TOWER_R: [number, number, number] = [748, 40, 168];

/** Shields on the right wall (the fourth only hangs in the changed picture). */
const SHIELDS: Array<[number, string, string, 'half' | 'quarters' | 'stripe' | 'chevron', Emblem]> = [
  [540, T.brights[2], '#FFFFFF', 'half', 'star'],
  [588, T.brights[0], '#FFFFFF', 'chevron', 'none'],
  [636, T.brights[4], '#FFF4C8', 'quarters', 'none'],
  [684, T.brights[3], '#FFFFFF', 'stripe', 'heart'],
];
const SHIELD_Y = 270;
const SHIELD_S = 0.74;

/** Banners on the left wall: x, colour. The second one changes colour. */
const BANNER_W = 44;
const BANNER_TOP = WALL_TOP + 4;
const BANNER_H = 104;

/** The keep at the back: centre x, base, scale. */
const KEEP: [number, number, number] = [400, 318, 0.78];

/** The well. */
const WELL: [number, number] = [136, 470];

/** The friends. */
const WADDLES: [number, number, number] = [246, 580, 1.05];
const DUMMY: [number, number, number] = [424, 566, 1];
const EMBER: [number, number, number] = [612, 582, 0.95];
const TOCK: [number, number, number] = [726, 584, 0.9];

/** Ember's practice puffs (round clouds, or little hearts in the changed picture). */
const PUFFS: Array<[number, number, number]> = [
  [548, 458, 13],
  [528, 426, 17],
  [544, 386, 21],
];

/* ------------------------------------------------------------------ local helpers */

/** A round corner tower: centre x, ground base, half width hw, top of the body; cone roof + pennant. */
function tower(x: number, base: number, hw: number, top: number, roof: string, o: { striped?: boolean; flagColor?: string; flagFlip?: boolean; flagShape?: 'pennant' | 'swallowtail' } = {}): string {
  const wl = T.stoneLine;
  let a = rect(x - hw, top, hw * 2, base - top, 0, url('ctStone'), stroke(wl, 4));
  a += rect(x + hw * 0.32, top + 6, hw * 0.6, base - top - 10, 0, wl, { opacity: 0.1 });
  a += path(`M${n(x - hw + 8)} ${n(top + 14)}V${n(base - 10)}`, 'none', { ...stroke('#FFFFFF', 5), opacity: 0.45 });
  const r = rng(Math.round(x));
  let b = '';
  for (let i = 0; i < 7; i++) b += `M${n(x - hw + 8 + r() * (hw * 2 - 30))} ${n(top + 30 + r() * (base - top - 50))}h${n(12 + r() * 8)}`;
  a += path(b, 'none', { ...stroke(wl, 2.4), opacity: 0.35 });
  // arched window + arrow slit
  a += path(`M${n(x - 11)} ${n(top + 70)}V${n(top + 52)}A11 11 0 0 1 ${n(x + 11)} ${n(top + 52)}V${n(top + 70)}Z`, url('ctArch'), stroke(wl, 3));
  a += rect(x - 4, top + 104, 8, 26, 4, '#7E74B2', { ...stroke(wl, 2), opacity: 0.9 });
  // crenellated cap
  const cw = hw + 8;
  let cren = `M${n(x - cw)} ${n(top + 14)}V${n(top - 4)}`;
  for (let xx = x - cw; xx < x + cw - 8; xx += 20) cren += `H${n(xx + 4)}V${n(top - 18)}H${n(xx + 14)}V${n(top - 4)}`;
  cren += `H${n(x + cw)}V${n(top + 14)}Z`;
  a += path(cren, url('ctStone'), stroke(wl, 3.5)) + path(`M${n(x - cw + 4)} ${n(top + 8)}H${n(x + cw - 4)}`, 'none', { ...stroke(wl, 2.2), opacity: 0.35 });
  // cone roof
  const rh = hw * 2.5;
  const ry = top - 16;
  const rw = hw + 12;
  const rl = darken(roof, 0.34);
  const cone = `M${n(x - rw)} ${n(ry)}Q${n(x - rw * 0.5)} ${n(ry - rh * 0.2)} ${n(x - 3)} ${n(ry - rh + 3)}Q${n(x)} ${n(ry - rh - 3)} ${n(x + 3)} ${n(ry - rh + 3)}Q${n(x + rw * 0.5)} ${n(ry - rh * 0.2)} ${n(x + rw)} ${n(ry)}Q${n(x)} ${n(ry + 10)} ${n(x - rw)} ${n(ry)}Z`;
  a += path(cone, roof, stroke(rl, 4));
  if (o.striped) {
    // tiled stripes running up to the tip
    for (const f of [-0.5, -0.17, 0.17, 0.5]) a += path(`M${n(x + f * rw - 8)} ${n(ry + 3 - Math.abs(f) * 2)}L${n(x - 1)} ${n(ry - rh + 6)}L${n(x + f * rw + 8)} ${n(ry + 4 - Math.abs(f) * 2)}Z`, lighten(roof, 0.55), { opacity: 0.95 });
  } else {
    a += path(`M${n(x - rw * 0.72)} ${n(ry - rh * 0.16)}Q${n(x)} ${n(ry - rh * 0.08)} ${n(x + rw * 0.72)} ${n(ry - rh * 0.16)}M${n(x - rw * 0.45)} ${n(ry - rh * 0.42)}Q${n(x)} ${n(ry - rh * 0.36)} ${n(x + rw * 0.45)} ${n(ry - rh * 0.42)}`, 'none', { ...stroke(rl, 2.4), opacity: 0.45 });
  }
  a += path(cone, 'none', stroke(rl, 4));
  a += path(`M${n(x - rw * 0.62)} ${n(ry - rh * 0.08)}Q${n(x - rw * 0.4)} ${n(ry - rh * 0.4)} ${n(x - rw * 0.12)} ${n(ry - rh * 0.8)}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  a += flag(x, ry - rh + 2, { color: o.flagColor ?? T.flags[0], shape: o.flagShape ?? 'swallowtail', pole: 36, len: 52, flip: o.flagFlip });
  return a;
}

/** A long hanging banner (rod on top, swallowtail bottom) with an emblem. */
function banner(x: number, top: number, w: number, h: number, color: string, mark: Emblem, trim: string = T.gold): string {
  const cl = darken(color, 0.32);
  const hw = w / 2;
  const d = `M${n(x - hw)} ${n(top)}H${n(x + hw)}V${n(top + h)}L${n(x)} ${n(top + h - 16)}L${n(x - hw)} ${n(top + h)}Z`;
  let a = path(d, color, stroke(cl, 3));
  a += path(`M${n(x - hw + 5)} ${n(top + 4)}V${n(top + h - 8)}M${n(x + hw - 5)} ${n(top + 4)}V${n(top + h - 8)}`, 'none', { ...stroke(trim, 3.4), opacity: 0.9 });
  a += path(`M${n(x - hw + 12)} ${n(top + 10)}V${n(top + h - 26)}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.35 });
  a += emblem(mark, x, top + h * 0.42, 12, mark === 'heart' ? '#FFFFFF' : T.gold);
  a += rect(x - hw - 6, top - 5, w + 12, 8, 4, T.wood, stroke(T.woodLine, 2.4)) + circle(x - hw - 6, top - 1, 4, T.gold, stroke(T.goldDeep, 1.6)) + circle(x + hw + 6, top - 1, 4, T.gold, stroke(T.goldDeep, 1.6));
  return a;
}

/** A stone wishing well on (x, base) with a little roof, a winch and (optionally) the bucket hanging down. */
function well(x: number, base: number, bucket: boolean): string {
  const st = T.warmStone;
  const sl = T.warmStoneLine;
  let a = tshadow(x, base, 76, 9);
  // posts + roof
  a += path(`M${x - 50} ${base - 50}V${base - 136}M${x + 50} ${base - 50}V${base - 136}`, 'none', stroke(T.woodLine, 9)) + path(`M${x - 50} ${base - 50}V${base - 136}M${x + 50} ${base - 50}V${base - 136}`, 'none', stroke(T.wood, 5));
  const roof = T.roofs[1];
  const rl = darken(roof, 0.34);
  a += path(`M${x - 72} ${base - 124}L${x} ${base - 172}L${x + 72} ${base - 124}Z`, roof, stroke(rl, 3.6));
  a += path(`M${x - 50} ${base - 136}L${x} ${base - 162}L${x + 50} ${base - 136}M${x - 28} ${base - 130}L${x} ${base - 148}L${x + 28} ${base - 130}`, 'none', { ...stroke(rl, 2.2), opacity: 0.45 });
  a += path(`M${x - 60} ${base - 128}L${x - 10} ${base - 160}`, 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.45 });
  // winch with rope
  a += rect(x - 50, base - 112, 100, 10, 5, T.woodDeep, stroke(T.woodLine, 2.6)) + circle(x + 56, base - 107, 7, T.wood, stroke(T.woodLine, 2.4)) + path(`M${x + 56} ${base - 107}L${x + 66} ${base - 96}`, 'none', stroke(T.woodLine, 4));
  a += path(`M${x - 6} ${base - 112}h12`, 'none', stroke('#D9C2A2', 8));
  // back rim (inside of the well)
  a += ellipse(x, base - 58, 62, 15, '#7E74B2', stroke(sl, 3));
  a += ellipse(x, base - 55, 50, 9, '#9FD8EA', { opacity: 0.8 });
  if (bucket) {
    const bc = T.brights[2];
    const bl = darken(bc, 0.34);
    a += path(`M${x} ${base - 106}V${base - 98}`, 'none', stroke('#B39876', 2.4));
    a += path(`M${x - 21} ${base - 90}Q${x} ${base - 112} ${x + 21} ${base - 90}`, 'none', stroke('#6E64A6', 3));
    a += path(`M${x - 22} ${base - 92}L${x - 16} ${base - 60}H${x + 16}L${x + 22} ${base - 92}Z`, bc, stroke(bl, 2.8)) + ellipse(x, base - 92, 22, 4.8, lighten(bc, 0.3), stroke(bl, 2.4));
    a += path(`M${x - 18} ${base - 79}H${x + 18}M${x - 16} ${base - 68}H${x + 16}`, 'none', stroke(bl, 2.2)) + path(`M${x - 12} ${base - 84}L${x - 10} ${base - 64}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  } else a += path(`M${x} ${base - 106}V${base - 64}`, 'none', stroke('#B39876', 2.4));
  // stone wall of the well
  a += path(`M${x - 62} ${base - 58}V${base - 8}Q${x} ${base + 10} ${x + 62} ${base - 8}V${base - 58}Q${x} ${base - 42} ${x - 62} ${base - 58}Z`, url('ctWarmStone'), stroke(sl, 3.4));
  for (const [yy, off] of [
    [-44, 0],
    [-28, 14],
    [-12, 0],
  ] as const) {
    let d = `M${x - 60} ${base + yy}Q${x} ${base + yy + 14} ${x + 60} ${base + yy}`;
    for (let i = 0; i < 4; i++) {
      const bx = x - 46 + off + i * 28;
      d += `M${bx} ${base + yy + 3 + Math.abs(bx - x) * -0.06 + 5}v12`;
    }
    a += path(d, 'none', { ...stroke(sl, 2), opacity: 0.4 });
  }
  a += ellipse(x, base - 58, 64, 15, 'none', stroke(sl, 3.4)) + path(`M${x - 64} ${base - 58}Q${x} ${base - 40} ${x + 64} ${base - 58}`, 'none', stroke(lighten(st, 0.3), 5));
  a += path(`M${x - 52} ${base - 40}V${base - 14}`, 'none', { ...stroke('#FFFFFF', 4), opacity: 0.45 });
  // flowers at the foot
  a += circle(x - 64, base - 6, 9, T.leaf, stroke(T.leafLine, 2.2)) + circle(x + 66, base - 6, 9, T.leaf, stroke(T.leafLine, 2.2));
  return a;
}

/** A friendly straw training dummy on (x, base) with a big painted face and a pot helmet. */
function dummy(x: number, base: number, s: number, mood: Mood): string {
  const straw = '#F6DFA6';
  const sl = '#C59A55';
  const sack = '#F7E9CC';
  const skl = '#C9A77C';
  let a = tshadow(0, 0, 40, 7);
  // post + base cross
  a += path('M-26 0H26M0 0V-150', 'none', stroke(T.woodLine, 13)) + path('M-26 0H26M0 0V-150', 'none', stroke(T.wood, 7.5));
  // arms: crossbar with straw tufts
  a += path('M-66 -118H66', 'none', stroke(T.woodLine, 11)) + path('M-66 -118H66', 'none', stroke(T.wood, 6));
  for (const side of [-1, 1]) {
    const tx = side * 66;
    a += path(`M${tx} -118l${side * 14} -10M${tx} -118l${side * 16} 0M${tx} -118l${side * 14} 10`, 'none', stroke(sl, 6)) + path(`M${tx} -118l${side * 14} -10M${tx} -118l${side * 16} 0M${tx} -118l${side * 14} 10`, 'none', stroke(straw, 3));
    a += rect(tx - 7, -126, 14, 16, 5, sack, stroke(skl, 2.4));
  }
  // sack body with a rope belt and patch
  a += path('M-32 -140Q-36 -100 -30 -62Q0 -52 30 -62Q36 -100 32 -140Q0 -150 -32 -140Z', sack, stroke(skl, 3.4));
  a += path('M-33 -92Q0 -84 33 -92', 'none', stroke('#B39876', 5)) + path('M-33 -92Q0 -84 33 -92', 'none', { ...stroke('#E7D3B8', 2.4), 'stroke-dasharray': '4 3' });
  a += rect(6, -82, 16, 14, 3, T.brights[2], stroke(darken(T.brights[2], 0.3), 2)) + path('M8 -80l12 10M20 -80l-12 10', 'none', { ...stroke('#FFFFFF', 1.6), opacity: 0.8 });
  a += path('M-24 -130Q-26 -110 -22 -96', 'none', { ...stroke('#FFFFFF', 3.4), opacity: 0.5 });
  // straw poking out at the bottom
  a += path('M-24 -60l-4 10M-12 -56l-2 12M0 -54v12M12 -56l2 12M24 -60l4 10', 'none', stroke(sl, 5)) + path('M-24 -60l-4 10M-12 -56l-2 12M0 -54v12M12 -56l2 12M24 -60l4 10', 'none', stroke(straw, 2.4));
  // head
  a += circle(0, -186, 46, sack, stroke(skl, 3.6));
  a += path('M-30 -214Q-20 -224 -6 -226', 'none', { ...stroke('#FFFFFF', 4), opacity: 0.55 });
  a += path('M-44 -176Q-30 -170 -38 -158M44 -176Q30 -170 38 -158', 'none', { ...stroke(skl, 2), 'stroke-dasharray': '3 3' });
  a += face({ x: 0, y: -186, s: 1.75, mood, gap: 14, blush: '#FFA3A3' });
  // pot helmet
  a += path('M-40 -218Q-40 -252 0 -254Q40 -252 40 -218Z', T.tin, stroke(T.tinLine, 3.4)) + rect(-46, -222, 92, 10, 5, lighten(T.tin, 0.3), stroke(T.tinLine, 3));
  a += path('M40 -238Q56 -240 58 -228', 'none', stroke(T.tinLine, 4)) + shine(-20, -240, 9, 4.5, -25, 0.8);
  return place(a, x, base, s);
}

/** A little wooden practice sword with its hilt at (x, y), pointing at angle deg (0 = up). */
function woodenSword(x: number, y: number, deg: number, len = 78): string {
  let a = path(`M0 0V${-len}`, 'none', stroke(T.woodLine, 13)) + path(`M0 0V${-len}`, 'none', stroke('#F2CFA0', 8));
  a += path(`M-6.5 ${-len + 2}L0 ${-len - 9}L6.5 ${-len + 2}Z`, '#F2CFA0', stroke(T.woodLine, 2.4));
  a += path(`M0 -14V${-len + 6}`, 'none', { ...stroke(T.woodDeep, 2), opacity: 0.6 });
  a += path('M-16 -6H16', 'none', stroke(T.woodLine, 9)) + path('M-16 -6H16', 'none', stroke(T.brights[0], 5));
  a += path('M0 -2V14', 'none', stroke(T.woodLine, 9)) + path('M0 -2V14', 'none', stroke('#8E6AB8', 5)) + circle(0, 17, 5, T.gold, stroke(T.goldDeep, 2));
  return place(a, x, y, 1, false, deg);
}

/** A puff of practice smoke: a round little cloud or a heart. */
function puff(x: number, y: number, r: number, hearty: boolean): string {
  if (hearty) return heart(x, y + r * 0.1, r * 1.05, '#FFC8DE', stroke('#E58AB0', 2.8)) + shine(x - r * 0.4, y - r * 0.3, r * 0.2, r * 0.12);
  return circle(x - r * 0.42, y + r * 0.18, r * 0.66, '#FFFFFF', stroke('#C9C2E6', 2.6)) + circle(x + r * 0.42, y + r * 0.18, r * 0.66, '#FFFFFF', stroke('#C9C2E6', 2.6)) + circle(x, y - r * 0.2, r * 0.76, '#FFFFFF', stroke('#C9C2E6', 2.6)) + circle(x - r * 0.42, y + r * 0.18, r * 0.66 - 2, '#FFFFFF') + circle(x + r * 0.42, y + r * 0.18, r * 0.66 - 2, '#FFFFFF') + circle(x, y - r * 0.2, r * 0.76 - 2, '#FFFFFF') + shine(x - r * 0.3, y - r * 0.5, r * 0.2, r * 0.12);
}

/** A stack of round hay bales on (x, base). */
function hayBales(x: number, base: number): string {
  const c = '#F6D98A';
  const cl = '#C9A24E';
  const bale = (bx: number, by: number, w: number, h: number): string =>
    rect(bx - w / 2, by - h, w, h, 10, c, stroke(cl, 3)) + path(`M${bx - w / 2 + 8} ${by - h * 0.66}H${bx + w / 2 - 8}M${bx - w / 2 + 8} ${by - h * 0.33}H${bx + w / 2 - 8}`, 'none', { ...stroke(cl, 2), opacity: 0.5 }) + path(`M${bx - w * 0.2} ${by - h}V${by}M${bx + w * 0.2} ${by - h}V${by}`, 'none', stroke('#B98A55', 3)) + path(`M${bx - w / 2 + 8} ${by - h + 8}h${w * 0.3}`, 'none', { ...stroke('#FFFFFF', 3), opacity: 0.5 });
  return tshadow(x, base, 70, 7) + bale(x - 32, base, 62, 40) + bale(x + 32, base, 62, 40) + bale(x, base - 40, 62, 38);
}

/* ------------------------------------------------------------------ level */

const shieldPts = (k: number): Point[] => SHIELDS.slice(0, k).map(([x]) => [x, SHIELD_Y] as Point);

export const level8: Level = {
  id: 'ct-8',
  title: 'The Castle Courtyard',
  findCount: 5,
  bigCount: 9,
  differences: [
    {
      id: 'banner',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: 196, y: BANNER_TOP - 12, w: 72, h: BANNER_H + 22 },
      label: 'Pink or blue banner?',
      say: 'The banner is pink… and blue!',
    },
    {
      id: 'shields',
      kind: 'count',
      theme: 'counting',
      hit: { type: 'rect', x: 512, y: 236, w: 200, h: 70 },
      label: '3 shields and 4 shields',
      say: 'Three shields on the wall… and four!',
      count: { a: shieldPts(3), b: shieldPts(4) },
    },
    {
      id: 'puffs',
      kind: 'shape',
      theme: 'shapes',
      hit: { type: 'rect', x: 500, y: 356, w: 78, h: 122 },
      label: 'Cloud puffs or heart puffs?',
      say: 'Ember puffs little clouds… and little hearts!',
    },
    {
      id: 'sword',
      kind: 'position',
      theme: 'position',
      hit: {
        type: 'poly',
        points: [
          [298, 366],
          [354, 366],
          [354, 444],
          [420, 448],
          [420, 488],
          [298, 488],
        ],
      },
      label: 'Sword up or sword sideways?',
      say: 'Waddles holds his sword up high… and points it at the dummy!',
    },
    {
      id: 'dummy',
      kind: 'expression',
      theme: 'emotions',
      hit: { type: 'circle', cx: DUMMY[0], cy: DUMMY[1] - 186, r: 46 },
      label: 'Happy or surprised dummy?',
      say: 'The straw dummy is laughing… and surprised!',
    },
    // big-kid set
    {
      id: 'pennant',
      kind: 'direction',
      theme: 'left-right',
      hit: { type: 'rect', x: KEEP[0] - 56, y: 18, w: 112, h: 58 },
      label: 'Flag flies left or right?',
      say: 'The flag on the keep flies to the right… and to the left!',
    },
    {
      id: 'bucket',
      kind: 'remove',
      theme: 'memory',
      hit: { type: 'rect', x: WELL[0] - 32, y: WELL[1] - 112, w: 64, h: 58 },
      label: 'Bucket or no bucket?',
      say: 'The well has a bucket… and no bucket!',
    },
    {
      id: 'roof',
      kind: 'pattern',
      theme: 'patterns',
      hit: { type: 'rect', x: TOWER_R[0] - 44, y: 50, w: 80, h: 112 },
      label: 'Plain or stripy roof?',
      say: 'A plain tower roof… and a stripy one!',
    },
    {
      id: 'vest',
      kind: 'color',
      theme: 'colors',
      hit: { type: 'rect', x: TOCK[0] - 38, y: TOCK[1] - 64, w: 76, h: 60 },
      label: 'Green or purple waistcoat?',
      say: 'Tock wears a green waistcoat… and a purple one!',
    },
  ],
  draw(c) {
    let s = defs(castleTownDefs());

    /* sky above the walls */
    s += sky('day');
    s += sun(196, 58, 24, 'happy');
    s += cloud(560, 52, 0.34) + cloud(660, 150, 0.26, { opacity: 0.85 });

    /* the keep at the back of the courtyard */
    const [kx, kb, ks] = KEEP;
    s += castle(kx, kb, ks, { gate: 'open', banner: T.brights[2], bannerEmblem: 'crown', flags: false });
    for (const side of [-1, 1]) {
      s += flag(kx + side * 86 * ks, kb - 290.8 * ks, { color: side < 0 ? T.flags[3] : T.flags[4], pole: 30, len: 32, s: ks });
      s += flag(kx + side * 140 * ks, kb - 260 * ks, { color: side < 0 ? T.flags[0] : T.flags[1], pole: 30, len: 32, s: ks });
    }
    s += flag(kx, kb - 324 * ks, { color: T.flags[2], shape: 'swallowtail', pole: 40, len: 58, s: ks, flip: c.on('pennant') });

    /* friends on the battlements (behind the parapet) */
    s += biscotti(150, WALL_TOP + 2, { s: 0.48, pose: 'wave', mood: 'joy', shadow: false });
    s += flora(650, WALL_TOP + 2, { s: 0.52, pose: 'cheer', carry: 'none', mood: 'joy', hat: '#F5D3A8', shadow: false, flip: true });

    /* side walls and corner towers */
    s += castleWall(-10, 292, WALL_BASE, WALL_H, { slits: 0 });
    s += castleWall(508, 810, WALL_BASE, WALL_H, { slits: 0 });
    s += tower(TOWER_L[0], WALL_BASE + 14, TOWER_L[1], TOWER_L[2], T.roofs[0], { flagColor: T.flags[1] });
    s += tower(TOWER_R[0], WALL_BASE + 14, TOWER_R[1], TOWER_R[2], T.roofs[2], { flagColor: T.flags[0], flagFlip: true, striped: c.on('roof') });

    /* banners on the left wall, shields on the right wall */
    s += banner(134, BANNER_TOP, BANNER_W, BANNER_H, T.brights[3], 'star');
    s += banner(232, BANNER_TOP, BANNER_W, BANNER_H, c.pick('banner', T.brights[0], '#7FB8F0'), 'heart');
    const k = c.pick('shields', 3, 4);
    SHIELDS.slice(0, k).forEach(([x, ca, cb, pat, em]) => (s += path(`M${x} ${SHIELD_Y - 30}V${SHIELD_Y - 22}`, 'none', stroke('#5E5383', 3)) + shield(x, SHIELD_Y, SHIELD_S, { colors: [ca, cb], pattern: pat, emblem: em })));

    /* the cobbled courtyard */
    s += cobbles(WALL_BASE + 12, { seed: 9 });
    s += ellipse(420, 520, 300, 70, '#FFFFFF', { opacity: 0.18 });

    /* props around the yard */
    s += hayBales(668, 432);
    s += well(WELL[0], WELL[1], !c.on('bucket'));

    /* pigeons on the wall top and in the yard */
    s += pigeon(300, WALL_TOP - 14, 0.6, { flip: true }) + pigeon(536, WALL_TOP - 14, 0.6, { pose: 'peck' });
    s += pigeon(58, 586, 0.8, { pose: 'peck' }) + pigeon(108, 574, 0.74, { flip: true });

    /* training: Waddles and his wooden sword, the dummy, Ember's puffs */
    s += dummy(DUMMY[0], DUMMY[1], DUMMY[2], c.pick('dummy', 'joy', 'surprised'));
    const up = !c.on('sword');
    const [wx, wy, ws] = WADDLES;
    s += waddles(wx, wy, { s: ws, pose: 'wave', mood: 'joy', carry: 'none', cape: T.brights[0], shield: { colors: [T.brights[2], '#FFFFFF'], pattern: 'half', emblem: 'star' } });
    s += woodenSword(wx + 70 * ws, wy - 108 * ws, up ? 12 : 90);
    const [ex, ey, es] = EMBER;
    s += ember(ex, ey, { s: es, mood: 'happy', flip: true, pose: 'stand', wings: 'open' });
    const hearty = c.on('puffs');
    s += PUFFS.map(([px, py, pr]) => puff(px, py, pr, hearty)).join('');

    /* Tock the coach with his clock */
    const [tx, ty, ts] = TOCK;
    s += tock(tx, ty, { s: ts, flip: true, pose: 'wave', mood: 'joy', vest: c.pick('vest', T.shutters[1], T.shutters[3]) });

    s += sparkle(330, 92, 6) + sparkle(470, 70, 7, '#FFF3C8') + sparkle(90, 230, 5);
    return s;
  },
  sticker: {
    id: 'st-ct-8',
    name: 'Brave Little Knight',
    draw: () =>
      defs(castleTownDefs()) +
      circle(100, 100, 80, '#E3F0FF') +
      circle(100, 100, 80, 'none', stroke('#9CC9FF', 5)) +
      shield(146, 136, 0.9, { colors: [T.brights[0], '#FFFFFF'], pattern: 'half', emblem: 'heart' }) +
      waddles(92, 178, { s: 0.78, pose: 'wave', mood: 'joy', carry: 'none', cape: T.brights[0], shield: false }) +
      woodenSword(92 + 70 * 0.78, 178 - 108 * 0.78, 12, 70) +
      sparkle(34, 48, 9, '#FFF3C8') +
      sparkle(170, 44, 7) +
      sparkle(36, 150, 6, '#FFF3C8'),
  },
};

