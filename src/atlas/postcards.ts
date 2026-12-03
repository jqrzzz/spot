/**
 * Postcard pictures for the famous places on the globe, plus the tiny glyph each place shows
 * on its pin and postage stamp. Original, hand-built SVG in the Little Wonder pastel style:
 * plum outlines, soft fills, light from the upper left. No text, logos, flags or religious
 * symbols — just the shapes a child recognises (a pointy tower, a snowy hat, a giant tortoise).
 *
 * Postcards use viewBox 0 0 240 150 and keep the subject inside x 30…210, because narrow card
 * layouts crop the sides. Glyphs are centred on 0,0 and fit a circle of radius ~12.
 */
import { P, circle, cloud, darken, ellipse, g, lighten, path, rainbow, rect, shine, sparkle, star, stroke } from '../art/kit.ts';

const INK = P.ink;
const ol = (w = 3) => stroke(INK, w);

/** Sky gradient filling the whole card (gradient id "bg"; callers namespace ids). */
const bg = (top: string, bottom: string): string =>
  `<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>` +
  rect(0, 0, 240, 150, 0, 'url(#bg)');

/** A thick rounded line with a plum outline (branches, necks, legs, wall tops). */
const tube = (d: string, color: string, w: number, ink = 5): string =>
  path(d, 'none', { stroke: INK, 'stroke-width': w + ink, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) +
  path(d, 'none', { stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

const waves = (y: number, color = '#fff', opacity = 0.8, w = 3): string =>
  `<path d="M0 ${y} Q15 ${y - 5} 30 ${y} T60 ${y} T90 ${y} T120 ${y} T150 ${y} T180 ${y} T210 ${y} T240 ${y}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" opacity="${opacity}"/>`;

const sun = (x: number, y: number, r: number, fill: string = P.lemon): string => circle(x, y, r, fill, ol(2.5)) + shine(x - r * 0.35, y - r * 0.35, r * 0.28, r * 0.18, -30, 0.7);

const birds = (x: number, y: number, s = 1): string =>
  `<path d="M${x} ${y} q${5 * s} ${-5 * s} ${10 * s} 0 q${5 * s} ${-5 * s} ${10 * s} 0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Palm tree with its trunk base at (x, y). */
function palm(x: number, y: number, s = 1): string {
  const T = (dx: number, dy: number) => `${x + dx * s} ${y + dy * s}`;
  return (
    tube(`M${T(0, 0)} Q${T(-4, -26)} ${T(10, -50)}`, P.wood, 6 * s) +
    path(`M${T(10, -50)} Q${T(-12, -66)} ${T(-32, -50)} Q${T(-12, -56)} ${T(10, -48)}Z`, '#7FD18D', ol(2.5)) +
    path(`M${T(10, -50)} Q${T(30, -70)} ${T(52, -56)} Q${T(30, -60)} ${T(10, -48)}Z`, '#7FD18D', ol(2.5)) +
    path(`M${T(10, -50)} Q${T(0, -74)} ${T(12, -84)} Q${T(10, -66)} ${T(12, -50)}Z`, '#9BE0A6', ol(2.5)) +
    path(`M${T(10, -50)} Q${T(38, -48)} ${T(44, -30)} Q${T(28, -44)} ${T(10, -48)}Z`, '#9BE0A6', ol(2.5)) +
    path(`M${T(10, -50)} Q${T(-16, -46)} ${T(-22, -28)} Q${T(-6, -42)} ${T(10, -48)}Z`, '#9BE0A6', ol(2.5)) +
    circle(x + 6 * s, y - 46 * s, 4 * s, '#C99A6E', ol(2)) +
    circle(x + 14 * s, y - 45 * s, 4 * s, '#C99A6E', ol(2))
  );
}

/** Five-petal flower (hibiscus / blossom) centred on (x, y). */
function flower(x: number, y: number, r: number, fill: string, centre: string = P.lemon, w = 2.5): string {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    petals += circle(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.5, fill, ol(w));
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    petals += circle(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.5 - w / 2, fill);
  }
  return petals + circle(x, y, r * 0.28, centre, ol(w * 0.8));
}

/** Sailboat floating at (x, y) (the waterline). */
function sailboat(x: number, y: number, hull: string, sail = '#fff', s = 1): string {
  return g(
    path('M0 -6 V-42', 'none', ol(2.5)) +
    path('M3 -40 L20 -10 H3Z', sail, ol(2.5)) +
    path('M-3 -32 L-15 -10 H-3Z', sail, ol(2.5)) +
    path('M-20 -6 H20 Q16 6 8 6 H-10 Q-17 6 -20 -6Z', hull, ol(2.5)) +
    path('M-13 0 H13', 'none', { stroke: '#fff', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0.7 }),
    { transform: `translate(${x} ${y}) scale(${s})` },
  );
}

/** Points along a quadratic Bézier, `count` of them, evenly spaced in t (ends excluded). */
function along(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, count: number): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1);
    const u = 1 - t;
    out.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]);
  }
  return out;
}

/** A stretch of the Great Wall along a quadratic curve: battlements, then the wall walk. */
function wallRun(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, w: number, merlons: number): string {
  const m = w * 0.55;
  const tops = along(x0, y0, cx, cy, x1, y1, merlons)
    .map(([x, y]) => rect(x - m / 2, y - w / 2 - m * 0.9, m, m * 1.4, 1.5, '#F5D9AE', ol(2.2)))
    .join('');
  return tops + tube(`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`, '#F5D9AE', w) + path(`M${x0} ${y0 + w * 0.18} Q${cx} ${cy + w * 0.18} ${x1} ${y1 + w * 0.18}`, 'none', { stroke: '#E6BE88', 'stroke-width': w * 0.28, 'stroke-linecap': 'round' });
}

/* ------------------------------------------------------------------ the postcards */

const ART: Record<string, () => string> = {
  giza: () =>
    bg('#FFDDB5', '#FFF4DE') +
    sun(188, 38, 19) +
    birds(44, 34) +
    birds(70, 26, 0.7) +
    path('M-10 124 Q50 104 120 114 T250 106 V150 H-10Z', '#FBD98A') +
    // small pyramid behind, then the big one, then the little one in front
    path('M150 118 L184 74 L218 118Z', '#F7C873', ol()) +
    path('M184 74 L218 118 L194 118Z', '#E8B25E') +
    path('M150 118 L184 74 L218 118Z', 'none', ol()) +
    path('M56 120 L112 44 L168 120Z', '#F9CF7E', ol()) +
    path('M112 44 L168 120 L130 120Z', '#E9B464') +
    `<path d="M76 104 H112 M66 112 H104 M88 90 H116 M98 74 H114 M104 60 H113" stroke="#E2A855" stroke-width="2.5" stroke-linecap="round"/>` +
    path('M56 120 L112 44 L168 120Z', 'none', ol()) +
    shine(100, 66, 4, 9, 35, 0.5) +
    path('M18 122 L40 94 L62 122Z', '#F7C873', ol()) +
    path('M40 94 L62 122 L48 122Z', '#E8B25E') +
    path('M18 122 L40 94 L62 122Z', 'none', ol()) +
    path('M-10 150 V126 Q60 114 120 122 T250 120 V150Z', '#FFE3A3', ol()) +
    palm(212, 132, 0.62) +
    `<path d="M28 136 q6 -3 12 0 M150 140 q6 -3 12 0 M88 132 q5 -3 10 0" fill="none" stroke="#E2B860" stroke-width="2.5" stroke-linecap="round"/>` +
    sparkle(140, 30, 5) +
    sparkle(30, 70, 4),

  kilimanjaro: () =>
    bg('#FFD9C2', '#FFF4E6') +
    sun(48, 40, 16, '#FFE0A0') +
    path('M-10 124 L66 58 Q82 46 102 45 H138 Q158 46 174 58 L250 124Z', '#B9A9F2', ol()) +
    path('M138 45 Q158 46 174 58 L250 124 H196 Z', '#A595E6') +
    path('M-10 124 L66 58 Q82 46 102 45 H138 Q158 46 174 58 L250 124Z', 'none', ol()) +
    path('M82 50 Q94 44 104 44 H136 Q146 44 158 50 L170 60 L158 57 L150 66 L138 58 L126 67 L114 58 L102 66 L92 57 L72 61Z', '#fff', ol(2.5)) +
    shine(100, 50, 8, 2.5, -8, 0.8) +
    cloud(44, 88, 0.36) +
    cloud(200, 80, 0.3) +
    path('M-10 150 V118 Q60 104 120 112 T250 110 V150Z', '#F4D27A', ol()) +
    // acacia tree
    tube('M186 126 Q190 104 182 90 M190 108 Q200 98 210 90', P.woodDeep, 5) +
    path('M150 92 Q156 76 182 80 Q196 70 216 78 Q236 78 236 92 Q224 100 200 96 Q176 102 160 98 Q148 98 150 92Z', '#8FD9A0', ol()) +
    // a giraffe peeking in
    tube('M56 132 V108', '#F6C46A', 5) +
    tube('M68 132 V108', '#F6C46A', 5) +
    ellipse(62, 106, 15, 10, '#FFD47E', ol()) +
    tube('M70 102 L80 72', '#FFD47E', 8) +
    ellipse(84, 68, 10, 7, '#FFD47E', { ...ol(), transform: 'rotate(-14 84 68)' }) +
    path('M78 60 L77 53 M84 59 L84 52', 'none', ol(2.5)) +
    circle(77, 52, 2.4, P.woodDeep) +
    circle(84, 51, 2.4, P.woodDeep) +
    circle(87, 66, 2, INK) +
    circle(92, 70, 2.2, P.blush, { opacity: 0.8 }) +
    circle(56, 104, 3, P.peachDeep, { opacity: 0.8 }) +
    circle(66, 110, 2.6, P.peachDeep, { opacity: 0.8 }) +
    circle(64, 100, 2.2, P.peachDeep, { opacity: 0.8 }) +
    circle(75, 88, 2.2, P.peachDeep, { opacity: 0.8 }) +
    `<path d="M26 134 q-1 -6 -5 -9 M29 134 q0 -8 2 -12 M32 134 q2 -6 6 -8 M142 138 q-1 -6 -5 -9 M145 138 q0 -8 2 -12 M148 138 q2 -6 6 -8" fill="none" stroke="#C9A24A" stroke-width="2.5" stroke-linecap="round"/>` +
    birds(196, 30, 0.8),

  'eiffel-tower': () =>
    bg('#E4D7FF', '#FFEAF3') +
    cloud(46, 42, 0.32) +
    cloud(200, 30, 0.26) +
    path('M-10 150 V124 Q120 110 250 124 V150Z', '#B8EBA6', ol()) +
    // tower
    path('M120 8 V22', 'none', ol(2.5)) +
    path('M116 22 H124 L126 30 H114Z', '#EBC296', ol(2.5)) +
    path('M114 30 H126 L134 72 H106Z', '#EBC296', ol()) +
    `<path d="M115 38 L130 64 M125 38 L110 64" stroke="#C99A6E" stroke-width="2" stroke-linecap="round"/>` +
    rect(100, 70, 40, 7, 2.5, '#E0B184', ol(2.5)) +
    path('M105 77 H135 L144 100 H96Z', '#EBC296', ol()) +
    `<path d="M106 82 L134 98 M134 82 L106 98" stroke="#C99A6E" stroke-width="2" stroke-linecap="round"/>` +
    rect(86, 98, 68, 8, 2.5, '#E0B184', ol(2.5)) +
    path('M90 106 H150 L166 130 H144 Q140 114 120 112 Q100 114 96 130 H74Z', '#EBC296', ol()) +
    shine(117, 50, 2, 9, 8, 0.55) +
    // round bushes and flower beds
    circle(52, 124, 12, '#7FD18D', ol()) +
    circle(68, 128, 9, '#9BE0A6', ol()) +
    circle(188, 124, 12, '#7FD18D', ol()) +
    circle(172, 128, 9, '#9BE0A6', ol()) +
    circle(50, 120, 2.6, P.pink) +
    circle(190, 119, 2.6, P.pink) +
    circle(66, 125, 2.4, P.lemon) +
    circle(174, 125, 2.4, P.lemon) +
    // twinkly lights
    sparkle(98, 46, 5, P.gold) +
    sparkle(144, 56, 6, P.gold) +
    sparkle(84, 84, 4, P.gold) +
    sparkle(156, 88, 4.5, P.gold) +
    sparkle(134, 20, 4, '#fff') +
    sparkle(106, 16, 3.5, '#fff'),

  venice: () =>
    bg('#FFD9CC', '#FFF0E6') +
    // houses along the canal
    rect(-6, 40, 54, 70, 4, '#FFB8A0', ol()) +
    rect(48, 54, 44, 56, 4, '#FFE08F', ol()) +
    rect(150, 48, 46, 62, 4, '#C9B2FF', ol()) +
    rect(196, 36, 50, 74, 4, '#A8E6CF', ol()) +
    path('M-6 40 H48 M48 54 H92 M150 48 H196 M196 36 H246', 'none', { stroke: INK, 'stroke-width': 6, 'stroke-linecap': 'round' }) +
    [
      [6, 54], [26, 54], [6, 80], [26, 80], [58, 66], [76, 66], [160, 60], [178, 60], [160, 84], [178, 84], [208, 50], [228, 50], [208, 76], [228, 76],
    ]
      .map(([x, y]) => path(`M${x} ${y + 14} V${y + 5} Q${x} ${y} ${x + 5} ${y} Q${x + 10} ${y} ${x + 10} ${y + 5} V${y + 14}Z`, '#FFF8EE', ol(2.2)))
      .join('') +
    rect(64, 90, 12, 20, 6, '#fff', ol(2.2)) +
    // little arched bridge
    path('M84 102 Q120 70 158 102 V110 H146 Q120 88 96 110 H84Z', '#FFF1DA', ol()) +
    path('M90 90 Q120 66 152 90', 'none', ol(2.5)) +
    `<path d="M98 86 V94 M108 80 V88 M120 77 V85 M132 80 V88 M142 86 V94" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>` +
    // canal
    rect(-10, 108, 260, 50, 0, '#8FD3F5') +
    path('M-10 108 H250', 'none', ol()) +
    waves(118, '#fff', 0.7, 2.5) +
    waves(142, '#fff', 0.5, 2.5) +
    // gondolier
    path('M150 72 L132 128', 'none', { stroke: P.woodDeep, 'stroke-width': 3.5, 'stroke-linecap': 'round' }) +
    rect(156, 92, 18, 22, 7, '#fff', ol(2.5)) +
    `<path d="M157 99 H173 M157 106 H173" stroke="#7FA8F0" stroke-width="3"/>` +
    rect(156, 92, 18, 22, 7, 'none', ol(2.5)) +
    circle(165, 84, 9, P.peach, ol(2.5)) +
    circle(168, 84, 1.8, INK) +
    circle(171, 88, 2.2, P.blush, { opacity: 0.7 }) +
    ellipse(165, 76, 13, 3.5, '#FFE08F', ol(2.2)) +
    path('M157 76 Q158 66 165 66 Q172 66 173 76Z', '#FFE08F', ol(2.2)) +
    path('M157.5 73 H172.5', 'none', { stroke: '#FF8FA8', 'stroke-width': 3 }) +
    path('M154 98 L148 84', 'none', { stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'round' }) +
    path('M154 98 L148 84', 'none', { stroke: P.peach, 'stroke-width': 3.5, 'stroke-linecap': 'round' }) +
    // gondola with curly ends
    path('M54 112 Q60 126 110 128 H170 Q196 126 204 104 Q206 96 210 94 Q206 104 204 112 Q196 132 170 134 H110 Q66 134 54 112Z', '#6E5B8C', ol()) +
    path('M70 122 Q110 130 180 124', 'none', { stroke: P.gold, 'stroke-width': 2.5, 'stroke-linecap': 'round' }) +
    path('M50 114 Q48 104 56 104', 'none', ol(3)) +
    sparkle(124, 30, 5) +
    sparkle(104, 18, 3.5),

  iceland: () =>
    bg('#5A5CA6', '#A3ACEB') +
    sparkle(30, 18, 3.5) +
    sparkle(92, 12, 3) +
    sparkle(196, 16, 4) +
    sparkle(224, 46, 3) +
    sparkle(150, 26, 2.5) +
    circle(64, 30, 1.6, '#fff') +
    circle(176, 40, 1.6, '#fff') +
    circle(12, 52, 1.4, '#fff') +
    // dancing lights
    `<g fill="none" stroke-linecap="round">` +
    `<path d="M-10 66 Q30 30 80 52 T170 40 T260 26" stroke="#8FF0C4" stroke-width="22" opacity="0.35"/>` +
    `<path d="M-10 66 Q30 30 80 52 T170 40 T260 26" stroke="#B8FFE0" stroke-width="9" opacity="0.85"/>` +
    `<path d="M-10 84 Q46 52 100 72 T200 58 T260 50" stroke="#E0A8FF" stroke-width="16" opacity="0.35"/>` +
    `<path d="M-10 84 Q46 52 100 72 T200 58 T260 50" stroke="#F3D4FF" stroke-width="6" opacity="0.85"/>` +
    `<path d="M30 44 V70 M50 38 V66 M120 40 V64 M150 36 V58 M190 30 V54 M214 28 V50" stroke="#C8FFE6" stroke-width="3" opacity="0.45"/>` +
    `</g>` +
    // snowy hills
    path('M-10 150 V108 L32 82 L56 98 L92 70 L132 104 L170 84 L210 106 L250 92 V150Z', '#E9F1FF', ol()) +
    path('M92 70 L132 104 L112 104 L104 88Z M32 82 L56 98 L42 98Z M170 84 L210 106 L190 104Z', '#C9D8F5') +
    path('M-10 150 V108 L32 82 L56 98 L92 70 L132 104 L170 84 L210 106 L250 92 V150Z', 'none', ol()) +
    path('M-10 150 V128 Q120 116 250 128 V150Z', '#F8FCFF', ol()) +
    // a cosy cottage
    rect(150, 108, 40, 24, 3, '#FF9F9F', ol()) +
    path('M144 110 L170 90 L196 110Z', '#fff', ol()) +
    rect(160, 114, 12, 10, 3, '#FFE78F', ol(2.2)) +
    rect(178, 116, 8, 16, 3, '#C9A27E', ol(2.2)) +
    circle(166, 119, 9, '#FFE78F', { opacity: 0.25 }) +
    rect(180, 90, 6, 12, 1.5, '#C9A27E', ol(2.2)) +
    circle(186, 82, 3, '#fff', { opacity: 0.6 }) +
    circle(191, 74, 4, '#fff', { opacity: 0.45 }) +
    // little pine trees
    path('M60 132 L70 108 L80 132Z', '#7FD18D', ol(2.5)) +
    path('M80 134 L88 116 L96 134Z', '#9BE0A6', ol(2.5)) +
    path('M66 120 L70 112 L74 120Z', '#fff'),

  'mount-fuji': () =>
    bg('#D3ECFF', '#FFEFF6') +
    sun(198, 34, 15, '#FFD9A8') +
    cloud(196, 70, 0.26) +
    // the mountain
    path('M4 124 L90 50 Q104 40 120 40 Q136 40 150 50 L236 124Z', '#9DB6F2', ol()) +
    path('M120 40 Q136 40 150 50 L236 124 H164Z', '#8AA5EA') +
    path('M4 124 L90 50 Q104 40 120 40 Q136 40 150 50 L236 124Z', 'none', ol()) +
    path('M90 50 Q104 40 120 40 Q136 40 150 50 L166 64 L154 60 L146 72 L134 62 L122 74 L110 62 L98 72 L88 60 L74 64Z', '#fff', ol(2.5)) +
    shine(104, 50, 9, 3, -20, 0.8) +
    // lake with a soft reflection
    rect(-10, 118, 260, 40, 0, '#BDE6FF') +
    path('M40 118 L104 146 H136 L200 118Z', '#ACC2F2', { opacity: 0.55 }) +
    path('M-10 118 H250', 'none', ol()) +
    waves(130, '#fff', 0.7, 2.5) +
    waves(144, '#fff', 0.45, 2.5) +
    path('M168 128 H200 Q196 136 188 136 H178 Q170 136 168 128Z', '#FFB98E', ol(2.5)) +
    // cherry blossom branch
    tube('M-8 12 Q30 22 52 40 M22 22 Q30 8 44 4 M40 34 Q60 34 72 26', P.woodDeep, 5) +
    flower(52, 40, 11, '#FFC2D8', '#FF8FB1') +
    flower(28, 28, 10, '#FFD5E5', '#FF8FB1') +
    flower(44, 6, 9, '#FFC2D8', '#FF8FB1') +
    flower(72, 26, 9, '#FFD5E5', '#FF8FB1') +
    flower(8, 14, 9, '#FFC2D8', '#FF8FB1') +
    ellipse(92, 30, 4, 2.6, '#FFC2D8', { ...ol(1.8), transform: 'rotate(30 92 30)' }) +
    ellipse(76, 54, 4, 2.6, '#FFD5E5', { ...ol(1.8), transform: 'rotate(-20 76 54)' }) +
    ellipse(206, 104, 4, 2.6, '#FFC2D8', { ...ol(1.8), transform: 'rotate(15 206 104)' }),

  'great-wall': () =>
    bg('#DDF1FF', '#F6FFEF') +
    sun(204, 30, 14) +
    cloud(52, 30, 0.28) +
    // hills
    path('M-10 90 Q30 60 80 74 Q120 50 170 60 Q210 46 250 58 V150 H-10Z', '#C3EBC4', ol()) +
    path('M-10 124 Q40 94 96 108 Q150 90 250 104 V150 H-10Z', '#9FDCA8', ol()) +
    // the wall wiggling over the hills: far part thin, near part thick
    wallRun(178, 58, 214, 50, 252, 46, 8, 5) +
    wallRun(112, 88, 140, 64, 166, 60, 9, 4) +
    wallRun(-12, 140, 40, 98, 92, 94, 15, 5) +
    // watchtowers
    rect(88, 66, 26, 30, 3, '#F5D9AE', ol()) +
    path('M86 66 V58 H93 V62 H98 V58 H104 V62 H109 V58 H116 V66Z', '#F5D9AE', ol(2.5)) +
    path('M96 96 V84 Q101 78 106 84 V96Z', '#B9825C', ol(2.2)) +
    rect(92, 70, 6, 6, 2, '#B9825C', ol(1.8)) +
    rect(104, 70, 6, 6, 2, '#B9825C', ol(1.8)) +
    rect(164, 44, 16, 20, 2.5, '#F5D9AE', ol(2.5)) +
    path('M162 44 V38 H167 V41 H170 V38 H174 V41 H177 V38 H182 V44Z', '#F5D9AE', ol(2)) +
    path('M169 64 V56 Q172 52 175 56 V64Z', '#B9825C', ol(1.8)) +
    // round trees
    circle(36, 82, 8, '#7FD18D', ol(2.5)) +
    circle(148, 106, 10, '#7FD18D', ol(2.5)) +
    circle(204, 98, 8, '#62BE78', ol(2.5)) +
    circle(222, 118, 11, '#7FD18D', ol(2.5)) +
    birds(132, 26, 0.8) +
    sparkle(30, 56, 4),

  'taj-mahal': () =>
    bg('#FFCFE3', '#FFF0E2') +
    circle(120, 58, 52, '#FFE7B8', { opacity: 0.7 }) +
    circle(120, 58, 34, '#FFF3D6', { opacity: 0.7 }) +
    sparkle(30, 30, 4) +
    sparkle(214, 24, 5) +
    sparkle(186, 52, 3) +
    // minarets
    [46, 194]
      .map(
        (x) =>
          rect(x - 4, 42, 8, 66, 2, '#FFF8FC', ol(2.5)) +
          path(`M${x - 6} 44 Q${x - 6} 34 ${x} 30 Q${x + 6} 34 ${x + 6} 44Z`, '#FFF8FC', ol(2.2)) +
          path(`M${x} 30 V25`, 'none', ol(2)) +
          `<path d="M${x - 5} 62 H${x + 5} M${x - 5} 82 H${x + 5}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,
      )
      .join('') +
    // main hall
    rect(70, 70, 100, 38, 3, '#FFF8FC', ol()) +
    path('M106 108 V86 Q120 70 134 86 V108Z', '#E8D8FF', ol(2.5)) +
    path('M80 104 V92 Q86 84 92 92 V104Z M148 104 V92 Q154 84 160 92 V104Z', '#E8D8FF', ol(2.2)) +
    path('M80 84 V78 Q86 72 92 78 V84Z M148 84 V78 Q154 72 160 78 V84Z', '#E8D8FF', ol(2)) +
    // little domes on the corners
    [78, 162].map((x) => path(`M${x - 8} 70 Q${x - 8} 60 ${x} 56 Q${x + 8} 60 ${x + 8} 70Z`, '#FFF8FC', ol(2.2)) + path(`M${x} 56 V52`, 'none', ol(2))).join('') +
    // the big onion dome
    rect(100, 62, 40, 9, 2, '#FFF8FC', ol(2.5)) +
    path('M98 62 Q90 46 104 36 Q116 28 120 18 Q124 28 136 36 Q150 46 142 62Z', '#FFF8FC', ol()) +
    path('M120 18 V8', 'none', ol(2.5)) +
    circle(120, 8, 2.6, P.gold, ol(1.8)) +
    shine(108, 44, 4, 8, 25, 0.9) +
    path('M98 62 Q90 46 104 36 Q116 28 120 18 Q112 34 112 62Z', '#FFE2F0', { opacity: 0.6 }) +
    // terrace, cypress trees and the long reflecting pool
    rect(30, 106, 180, 8, 3, '#F3E4FF', ol(2.5)) +
    path('M-10 150 V114 H250 V150Z', '#B8EBA6', ol()) +
    path('M104 114 H136 L150 150 H90Z', '#BDE6FF', ol(2.5)) +
    path('M120 118 V146', 'none', { stroke: '#fff', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.8 }) +
    [62, 82, 158, 178].map((x, i) => ellipse(x, 128 + (i % 2) * 4, 6, 14, i % 2 ? '#62BE78' : '#7FD18D', ol(2.5))).join('') +
    flower(24, 136, 7, '#FFB8D6') +
    flower(218, 138, 7, '#FFE08F', '#FFB37A'),

  'machu-picchu': () =>
    bg('#D6EEFF', '#F2FFF4') +
    // mountains
    path('M-10 120 Q20 60 60 70 Q90 76 120 120Z', '#B5E6BE', ol()) +
    path('M118 132 Q128 74 150 40 Q162 24 176 40 Q196 74 212 132Z', '#8FD9A0', ol()) +
    path('M163 30 Q174 34 176 40 Q196 74 212 132 H184 Q182 80 163 30Z', '#7CCB8F') +
    path('M118 132 Q128 74 150 40 Q162 24 176 40 Q196 74 212 132Z', 'none', ol()) +
    cloud(208, 62, 0.28) +
    cloud(60, 40, 0.3) +
    // terraces
    path('M-10 150 V104 Q40 96 120 104 V150Z', '#A8E2A0', ol()) +
    `<path d="M-6 112 Q40 104 116 112 M-6 122 Q40 114 116 122 M-6 132 Q40 124 116 132 M-6 142 Q40 134 116 142" fill="none" stroke="#6CC283" stroke-width="3" stroke-linecap="round"/>` +
    // stone houses
    [[36, 86], [62, 90], [88, 86]]
      .map(
        ([x, y]) =>
          rect(x - 11, y, 22, 16, 2, '#EDE3D4', ol(2.5)) +
          path(`M${x - 14} ${y + 1} L${x} ${y - 12} L${x + 14} ${y + 1}Z`, '#F2C98B', ol(2.5)) +
          path(`M${x - 4} ${y + 16} L${x - 3} ${y + 7} H${x + 3} L${x + 4} ${y + 16}Z`, '#B9A68E', ol(1.8)),
      )
      .join('') +
    path('M110 150 Q160 126 250 128 V150Z', '#B8EBA6', ol()) +
    // a llama with a cosy blanket
    tube('M170 136 V124 M178 136 V124 M196 136 V124 M204 136 V124', '#FFF8EE', 4.5) +
    ellipse(188, 118, 22, 12, '#FFF8EE', ol()) +
    path('M176 108 Q188 104 198 108 L200 118 Q188 122 176 118Z', '#FF9DBB', ol(2.2)) +
    `<path d="M178 113 H198" stroke="${P.gold}" stroke-width="2.5"/>` +
    tube('M204 114 Q208 100 208 88', '#FFF8EE', 9) +
    ellipse(212, 84, 9, 7, '#FFF8EE', ol()) +
    ellipse(219, 87, 4.5, 3.6, '#FFE7D6', ol(2)) +
    path('M206 78 L204 68 Q208 70 209 77Z M213 77 L214 67 Q217 71 216 78Z', '#FFF8EE', ol(2)) +
    circle(212, 82, 1.8, INK) +
    circle(210, 88, 2.2, P.blush, { opacity: 0.7 }) +
    path('M166 112 Q160 110 162 104', 'none', ol(2.5)) +
    sparkle(106, 28, 4),

  galapagos: () =>
    bg('#CDEFFF', '#EEFFF6') +
    sun(40, 32, 14) +
    birds(84, 24, 0.8) +
    // a green volcanic island far away
    path('M120 98 Q148 60 184 64 Q214 70 250 98Z', '#B6DFA2', ol()) +
    path('M184 64 Q214 70 250 98 H210 Q204 76 184 64Z', '#A2D38E') +
    path('M120 98 Q148 60 184 64 Q214 70 250 98Z', 'none', ol()) +
    rect(-10, 94, 260, 60, 0, '#9FDFF2') +
    path('M-10 94 H250', 'none', ol()) +
    waves(104, '#fff', 0.7, 2.5) +
    // beach
    path('M-10 150 V122 Q50 104 130 114 Q190 122 250 112 V150Z', '#FFE7B0', ol()) +
    // giant tortoise
    ellipse(46, 134, 7, 5, '#C9C38E', ol(2.5)) +
    ellipse(98, 134, 7, 5, '#C9C38E', ol(2.5)) +
    tube('M100 122 Q110 112 118 110', '#D7D19C', 8) +
    ellipse(124, 106, 10, 8, '#D7D19C', ol()) +
    circle(127, 103, 2, INK) +
    path('M126 110 Q130 112 133 109', 'none', ol(2)) +
    circle(122, 108, 2.4, P.blush, { opacity: 0.7 }) +
    path('M36 128 Q36 92 72 90 Q108 92 108 128Z', '#9FCB86', ol()) +
    `<path d="M60 96 L56 110 L72 118 L88 110 L84 96 M56 110 L42 116 M88 110 L102 116 M72 118 V128 M47 101 L56 110 M97 101 L88 110" fill="none" stroke="#6FA85E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` +
    path('M36 128 Q36 92 72 90 Q108 92 108 128Z', 'none', ol()) +
    rect(32, 124, 80, 8, 4, '#C9C38E', ol(2.5)) +
    shine(56, 100, 8, 4, -30, 0.5) +
    // blue-footed bird
    ellipse(170, 134, 8, 3.6, '#59B6FF', ol(2.5)) +
    ellipse(188, 134, 8, 3.6, '#59B6FF', ol(2.5)) +
    tube('M174 128 V122 M184 128 V122', '#59B6FF', 3) +
    ellipse(179, 108, 13, 17, '#FFF8EE', ol()) +
    path('M168 102 Q160 116 170 124 Q176 114 172 102Z', '#C9A27E', ol(2.2)) +
    path('M190 102 Q198 116 188 124 Q182 114 186 102Z', '#C9A27E', ol(2.2)) +
    circle(179, 86, 9, '#FFF8EE', ol()) +
    path('M186 86 L200 92 L186 92Z', '#A8C8E8', ol(2)) +
    circle(182, 84, 1.9, INK) +
    circle(178, 89, 2.2, P.blush, { opacity: 0.7 }) +
    sparkle(214, 40, 4),

  'grand-canyon': () =>
    bg('#FFDCC6', '#FFF3E4') +
    sun(196, 30, 15) +
    // far mesas
    path('M60 96 V70 Q60 64 66 64 H94 Q100 64 100 70 V80 H140 V66 Q140 60 146 60 H170 Q176 60 176 66 V96Z', '#FFCBB0', ol(2.5)) +
    `<path d="M62 76 H98 M142 72 H174 M102 88 H174" stroke="#F4AE8E" stroke-width="2.5" stroke-linecap="round"/>` +
    // the river in the deep middle
    path('M70 150 Q96 124 112 110 Q124 100 146 102 Q160 104 170 150Z', '#8FD3F5', ol()) +
    `<path d="M104 130 Q114 118 126 114 M136 112 Q146 112 150 120" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>` +
    // near walls
    path('M-10 150 V54 H34 Q44 54 44 64 V78 H62 Q72 78 72 88 V104 H88 Q96 104 96 112 V150Z', '#F7A67C', ol()) +
    `<path d="M-6 68 H38 M-6 84 H66 M-6 100 H70 M-6 118 H90 M-6 134 H92" stroke="#E98B64" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
    path('M250 150 V48 H206 Q196 48 196 58 V74 H180 Q170 74 170 84 V100 H156 Q148 100 148 108 V150Z', '#FFB98E', ol()) +
    `<path d="M246 62 H202 M246 80 H176 M246 96 H172 M246 114 H152 M246 132 H150" stroke="#F09A70" stroke-width="3" stroke-linecap="round" opacity="0.7"/>` +
    // cactus on the rim
    rect(16, 30, 10, 24, 5, '#8FD9A0', ol(2.5)) +
    tube('M16 44 H11 Q8 44 8 40 V36', '#8FD9A0', 4, 5) +
    circle(21, 29, 2.5, P.pink, ol(1.5)) +
    // condors gliding
    birds(108, 36) +
    birds(136, 48, 0.7) +
    sparkle(226, 70, 4) +
    sparkle(50, 22, 3.5),

  'niagara-falls': () =>
    bg('#D4EEFF', '#F0FAFF') +
    // river above the falls
    path('M-10 40 Q120 26 250 42 V64 Q120 52 -10 62Z', '#8FD3F5', ol()) +
    waves(48, '#fff', 0.7, 2.5) +
    // the falling water
    path('M30 58 Q120 46 210 58 V112 Q120 122 30 112Z', '#B5E1FF', ol()) +
    `<path d="M44 62 V108 M58 60 V112 M74 58 V114 M92 56 V116 M108 55 V117 M126 55 V117 M144 56 V116 M162 57 V115 M180 58 V114 M196 60 V111" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>` +
    // green cliffs on both sides
    path('M-10 54 Q14 52 36 60 V124 H-10Z', '#C9B8A8', ol()) +
    path('M-10 54 Q14 52 36 60 V68 Q14 62 -10 64Z', '#8FD9A0', ol(2.5)) +
    path('M250 52 Q226 50 204 60 V124 H250Z', '#C9B8A8', ol()) +
    path('M250 52 Q226 50 204 60 V68 Q226 62 250 62Z', '#8FD9A0', ol(2.5)) +
    // pool with a rainbow in the mist
    rect(-10, 116, 260, 40, 0, '#9FD9F5') +
    rainbow(150, 128, 54, 6, P.rainbow, 0.85) +
    cloud(40, 118, 0.34, { opacity: 0.95 }) +
    cloud(110, 122, 0.4, { opacity: 0.95 }) +
    cloud(196, 118, 0.34, { opacity: 0.95 }) +
    // a little boat
    path('M150 136 H196 Q192 146 182 146 H162 Q154 146 150 136Z', '#FFB98E', ol(2.5)) +
    rect(160, 124, 26, 12, 3, '#fff', ol(2.2)) +
    circle(166, 122, 4.5, '#B79BFF', ol(2)) +
    circle(178, 122, 4.5, '#B79BFF', ol(2)) +
    sparkle(120, 20, 4) +
    sparkle(30, 22, 3.5) +
    sparkle(220, 24, 4.5),

  hawaii: () =>
    bg('#FFD8E4', '#FFF1DE') +
    sun(204, 28, 13) +
    cloud(132, 22, 0.3, { fill: '#F6F0FF', shade: '#E2D8F2' }) +
    cloud(150, 14, 0.2, { fill: '#F6F0FF', shade: '#E2D8F2' }) +
    // the volcano
    path('M34 112 L92 50 Q104 42 120 42 Q136 42 148 50 L206 112Z', '#B6A6CF', ol()) +
    path('M120 42 Q136 42 148 50 L206 112 H162Z', '#A493C2') +
    path('M34 112 L92 50 Q104 42 120 42 Q136 42 148 50 L206 112Z', 'none', ol()) +
    ellipse(120, 46, 22, 5, '#FF8F6B', ol(2.5)) +
    ellipse(116, 45, 10, 2, '#FFD66B') +
    path('M106 50 Q98 64 100 74 Q102 82 94 92 Q90 100 96 104 Q104 96 106 86 Q110 74 112 50Z', '#FFA25C', ol(2.5)) +
    path('M130 50 Q138 62 136 72 Q134 80 142 86 Q138 92 132 86 Q126 76 124 50Z', '#FFB46A', ol(2.5)) +
    `<path d="M100 76 Q99 84 96 90" stroke="${P.lemon}" stroke-width="2" stroke-linecap="round" fill="none"/>` +
    // sea and beach
    rect(-10, 106, 260, 50, 0, '#9FDDF5') +
    path('M-10 106 H250', 'none', ol()) +
    waves(116, '#fff', 0.7, 2.5) +
    path('M-10 150 V128 Q40 114 110 126 Q150 134 160 150Z', '#FFE7B0', ol()) +
    palm(40, 132, 0.72) +
    flower(214, 132, 13, '#FF9DBB', P.lemon, 2.5) +
    flower(186, 140, 8, '#FFC59E', P.lemon, 2) +
    sparkle(24, 40, 4) +
    sparkle(76, 24, 3),

  'sydney-harbour': () =>
    bg('#C9EDFF', '#FFF5DE') +
    sun(42, 28, 14) +
    birds(176, 18, 0.7) +
    birds(198, 28, 0.55) +
    // the arch bridge: two stone towers, a steel arch and the road
    path('M30 98 Q120 -2 210 98 L196 98 Q120 18 44 98Z', '#B9B6DE', ol()) +
    `<path d="M52 82 L64 74 M72 64 L86 58 M96 50 L110 46 M130 46 L144 50 M154 58 L168 64 M176 74 L188 82" stroke="#8E89C2" stroke-width="2.5" stroke-linecap="round"/>` +
    `<path d="M80 62 V74 M96 52 V74 M112 46 V74 M128 46 V74 M144 52 V74 M160 62 V74" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>` +
    rect(-10, 72, 260, 8, 3, '#D4D0EE', ol(2.5)) +
    rect(14, 58, 26, 44, 3, '#F3E6CC', ol()) +
    rect(200, 58, 26, 44, 3, '#F3E6CC', ol()) +
    path('M14 66 H40 M200 66 H226', 'none', ol(2.2)) +
    rect(22, 82, 10, 12, 2, '#E3D2B0', ol(1.8)) +
    rect(208, 82, 10, 12, 2, '#E3D2B0', ol(1.8)) +
    // harbour
    rect(-10, 98, 260, 60, 0, '#8FD3F5') +
    path('M-10 98 H250', 'none', ol()) +
    waves(110, '#fff', 0.6, 2.5) +
    waves(140, '#fff', 0.45, 2.5) +
    // boats
    sailboat(68, 128, '#FF9DBB', '#fff', 1.05) +
    sailboat(186, 132, '#FFD66B', '#E6F5FF', 0.85) +
    path('M110 112 H156 Q152 122 142 122 H120 Q112 122 110 112Z', '#7FD18D', ol(2.5)) +
    rect(118, 102, 30, 10, 3, '#FFE78F', ol(2.2)) +
    `<path d="M124 107 H128 M133 107 H137 M142 107 H144" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
    rect(130, 94, 6, 8, 2, '#FF9DBB', ol(1.8)) +
    sparkle(120, 16, 4) +
    sparkle(226, 46, 3.5),
};

/** Postcard picture for a place (viewBox 0 0 240 150). */
export function postcardArt(id: string): string {
  return (ART[id] ?? (() => bg('#EEE6FF', '#FFF0F6') + sparkle(120, 75, 20)))();
}

export const hasPostcard = (id: string): boolean => id in ART;

/* ------------------------------------------------------------------ pin & stamp glyphs */

const GLYPH: Record<string, () => string> = {
  giza: () =>
    path('M-12 8 L-3 -7 L6 8Z', '#FFE7B0', ol(2)) +
    path('M2 8 L8 -1 L14 8Z', '#FFE7B0', ol(2)) +
    circle(7, -8, 2.6, '#fff', ol(1.6)),
  kilimanjaro: () => path('M-13 8 L-5 -3 Q-2 -6 2 -6 Q5 -6 7 -3 L14 8Z', '#E6E0FF', ol(2)) + path('M-5 -3 Q-2 -6 2 -6 Q5 -6 7 -3 L8 0 L4 -1 L1 1 L-2 -1 L-6 0Z', '#fff', ol(1.6)),
  'eiffel-tower': () => path('M0 -13 L3 -2 L4 2 L8 10 H4 Q2 5 0 5 Q-2 5 -4 10 H-8 L-4 2 L-3 -2Z', '#FFF1DE', ol(2)) + path('M-4.5 1.5 H4.5', 'none', ol(1.8)),
  venice: () => path('M-13 1 Q-8 8 0 8 Q8 8 12 1 Q13 -3 14 -4 Q12 4 8 9 Q0 12 -8 9 Q-12 6 -13 1Z', '#6E5B8C', ol(1.8)) + path('M3 4 L-4 -11', 'none', ol(2)) + `<path d="M-12 12 q3 -2 6 0 t6 0 t6 0 t6 0" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`,
  iceland: () =>
    `<path d="M-12 -2 Q-6 -10 0 -5 T12 -8" fill="none" stroke="#B8FFE0" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M-12 4 Q-4 -3 2 1 T12 0" fill="none" stroke="#F3D4FF" stroke-width="3" stroke-linecap="round"/>` +
    path('M-12 12 L-4 5 L1 9 L6 4 L12 10 V12Z', '#fff', ol(1.6)) +
    circle(8, -12, 1.2, '#fff'),
  'mount-fuji': () => path('M-13 9 L-4 -5 Q-2 -8 0 -8 Q2 -8 4 -5 L13 9Z', '#C6D6FF', ol(2)) + path('M-4 -5 Q-2 -8 0 -8 Q2 -8 4 -5 L6.5 -1.5 L3.5 -2.5 L1.5 0 L-1 -2.5 L-3.5 0 L-6.5 -1.5Z', '#fff', ol(1.6)),
  'great-wall': () =>
    path('M-13 8 Q-4 2 4 -2 T13 -6', 'none', { stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'round' }) +
    path('M-13 8 Q-4 2 4 -2 T13 -6', 'none', { stroke: '#FFF1DA', 'stroke-width': 3.5, 'stroke-linecap': 'round' }) +
    rect(-5, -9, 9, 11, 1.5, '#FFF1DA', ol(1.8)) +
    path('M-6 -9 V-12 H-3 V-10 H0 V-12 H2 V-10 H5 V-12', 'none', ol(1.6)),
  'taj-mahal': () =>
    rect(-9, 2, 18, 7, 1, '#fff', ol(1.8)) +
    path('M-6 2 Q-8 -5 -3 -8 Q-1 -9 0 -12 Q1 -9 3 -8 Q8 -5 6 2Z', '#fff', ol(1.8)) +
    rect(-12.5, -5, 3, 14, 1, '#fff', ol(1.4)) +
    rect(9.5, -5, 3, 14, 1, '#fff', ol(1.4)),
  'machu-picchu': () =>
    path('M-6 9 Q-3 -6 3 -12 Q6 -14 8 -10 Q11 -2 13 9Z', '#B8F0C4', ol(2)) +
    path('M-13 9 V4 H-8 V0 H-3 V9Z', '#EDE3D4', ol(1.6)),
  galapagos: () =>
    path('M-11 5 Q-11 -8 -1 -8 Q9 -8 9 5Z', '#B8DFA0', ol(2)) +
    circle(12, 1, 3.2, '#E8E2B0', ol(1.6)) +
    path('M-6 -3 L-1 1 L4 -3', 'none', { stroke: '#6FA85E', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) +
    ellipse(-7, 7, 2.6, 2, '#E8E2B0', ol(1.4)) +
    ellipse(5, 7, 2.6, 2, '#E8E2B0', ol(1.4)),
  'grand-canyon': () =>
    path('M-13 9 V-6 H-7 V-1 H-3 V9Z', '#FFD2B8', ol(1.8)) +
    path('M13 9 V-8 H7 V-2 H3 V9Z', '#FFD2B8', ol(1.8)) +
    path('M-3 9 Q0 4 3 9Z', '#BFE8FF', ol(1.4)),
  'niagara-falls': () =>
    rect(-10, -9, 20, 15, 2, '#D9F1FF', ol(1.8)) +
    `<path d="M-6 -6 V3 M-2 -6 V4 M2 -6 V4 M6 -6 V3" stroke="#7FB8E8" stroke-width="1.6" stroke-linecap="round"/>` +
    circle(-8, 8, 3.4, '#fff', ol(1.4)) +
    circle(-1, 9, 3.8, '#fff', ol(1.4)) +
    circle(7, 8, 3.4, '#fff', ol(1.4)),
  hawaii: () =>
    path('M-13 9 L-5 -4 H5 L13 9Z', '#E6DCF5', ol(2)) +
    ellipse(0, -4, 5, 1.6, '#FF8F6B', ol(1.4)) +
    path('M-2 -3 Q-4 2 -6 4 Q-3 4 0 -3Z', '#FFA25C', ol(1.2)) +
    circle(3, -10, 2.4, '#fff', { opacity: 0.85 }) +
    circle(6, -13, 1.6, '#fff', { opacity: 0.7 }),
  'sydney-harbour': () =>
    path('M-12 6 Q0 -18 12 6 L9 6 Q0 -11 -9 6Z', '#E6E4FF', ol(1.8)) +
    path('M-14 1 H14', 'none', ol(2)) +
    path('M-4 12 H6 Q5 14 3 14 H-2 Q-4 14 -4 12Z', '#fff', ol(1.4)) +
    path('M1 11 V5 L5 10Z', '#fff', ol(1.2)),
};

/** Small picture of a place for its pin and stamp, centred on 0,0 (radius ~12). */
export function placeGlyph(id: string): string {
  return (GLYPH[id] ?? (() => star(0, 0, 9, P.gold, { inner: 0.5, outline: INK, width: 2 })))();
}

export const hasGlyph = (id: string): boolean => id in GLYPH;

/** Scalloped edge path (a postage-stamp / rosette rim) around (0,0). */
function scallop(r: number, bumps: number, depth: number): string {
  let d = '';
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * Math.PI * 2 - Math.PI / 2;
    const am = ((i - 0.5) / bumps) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) d += `M${x.toFixed(2)} ${y.toFixed(2)}`;
    else d += `Q${(Math.cos(am) * (r + depth)).toFixed(2)} ${(Math.sin(am) * (r + depth)).toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d + 'Z';
}

/** Round, scalloped postcard pin (viewBox -22 -22 44 44). */
export function placePinArt(id: string, color: string): string {
  return (
    ellipse(0, 17.5, 10, 3, INK, { opacity: 0.16 }) +
    path(scallop(17, 14, 3.4), '#fff', ol(2.4)) +
    circle(0, 0, 13.6, color, ol(2)) +
    g(placeGlyph(id), { transform: 'scale(0.86)' }) +
    ellipse(-6.5, -8, 4, 2.2, '#fff', { opacity: 0.6, transform: 'rotate(-35 -6.5 -8)' })
  );
}

/** Perforated postage stamp with the place's glyph (viewBox 0 0 64 76). */
export function stampArt(id: string, color: string): string {
  // Perforations: little round bites all along the edges.
  let holes = '';
  for (let x = 6; x <= 58; x += 6.5) holes += circle(x, 0, 2.6, '#000') + circle(x, 76, 2.6, '#000');
  for (let y = 6; y <= 70; y += 6.5) holes += circle(0, y, 2.6, '#000') + circle(64, y, 2.6, '#000');
  return (
    `<defs><mask id="perf"><rect x="0" y="0" width="64" height="76" fill="#fff"/>${holes}</mask></defs>` +
    `<g mask="url(#perf)">` +
    rect(0, 0, 64, 76, 2, '#fff') +
    `</g>` +
    rect(7, 7, 50, 62, 4, lighten(color, 0.25), { stroke: darken(color, 0.2), 'stroke-width': 1.5 }) +
    g(placeGlyph(id), { transform: 'translate(32 34) scale(1.6)' }) +
    sparkle(48, 15, 3.5) +
    `<path d="M15 60 q4.25 -3 8.5 0 t8.5 0 t8.5 0 t8.5 0" fill="none" stroke="${darken(color, 0.25)}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>`
  );
}

/** Wavy postmark lines (viewBox 0 0 120 50). */
export function postmarkArt(): string {
  return (
    circle(24, 25, 19, 'none', { stroke: INK, 'stroke-width': 2.5, opacity: 0.35, 'stroke-dasharray': '1 0' }) +
    circle(24, 25, 13, 'none', { stroke: INK, 'stroke-width': 1.5, opacity: 0.25 }) +
    star(24, 25, 5, 'none', { outline: INK, width: 1.5, opacity: 0.3 }) +
    `<path d="M46 14 q8 -6 16 0 t16 0 t16 0 t16 0 M46 25 q8 -6 16 0 t16 0 t16 0 t16 0 M46 36 q8 -6 16 0 t16 0 t16 0 t16 0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" opacity="0.3"/>`
  );
}
