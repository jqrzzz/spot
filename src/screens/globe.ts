/**
 * Travel the world: a spinning pastel globe. Drag to spin it, tap a pin to visit a region,
 * and watch your buddy float there in a hot-air balloon. Smaller round "postcard" pins mark
 * famous real places (src/atlas/places.ts); tapping one opens its postcard.
 *
 * The globe is one SVG redrawn with requestAnimationFrame, but only while something moves
 * (dragging, inertia, idle spin, a tween or the balloon flight). Geometry lives in
 * src/atlas/globe.ts; this file is the screen, its little illustrations and the interaction.
 */
import '../styles/globe.css';
import { sound } from '../core/audio.ts';
import { voice } from '../core/voice.ts';
import { store } from '../core/storage.ts';
import { addStrings, t } from '../core/i18n.ts';
import { namespaceIds, nextPrefix } from '../core/scene.ts';
import { REGIONS, findRegion, regionName, type Destination, type Region } from '../atlas/regions.ts';
import { isPlace, placeName, placeTeaser, placesIn, type Place } from '../atlas/places.ts';
import { placePinArt, postcardArt, stampArt } from '../atlas/postcards.ts';
import {
  WONDER_ISLES,
  clamp,
  graticule,
  linesPath,
  lonDelta,
  prepareLandmasses,
  rotateVec,
  shapePath,
  slerp,
  DEG,
  toVec3,
  viewRot,
  type Vec3,
  type View,
} from '../atlas/globe.ts';
import { P, circle, cloud, darken, ellipse, face, g, heart, lighten, path, rainbow, rect, shine, sparkle, star, stroke } from '../art/kit.ts';
import { getBuddy, type Buddy } from '../identity/buddies.ts';
import { icon } from '../identity/icons.ts';
import { findWorld } from '../worlds/registry.ts';
import { button, h, pulse, reducedMotion, svg } from '../ui/dom.ts';
import { go, type Screen } from '../ui/router.ts';
import { playerChip } from './worlds.ts';

addStrings({
  en: {
    'globe.close': 'Close',
    'globe.youAreHere': '{name} is here',
  },
  es: {
    'globe.close': 'Cerrar',
    'globe.youAreHere': '{name} está aquí',
  },
});

const TILT = 60;
const IDLE_DELAY = 2600;
const IDLE_SPEED = 0.0045; // degrees per ms
const TAP_SLOP = 10;

/** The view that shows a place nicely: centred in longitude, place a little above the middle. */
const viewFor = (lon: number, lat: number): View => ({ lon, lat: clamp(lat - 20, -55, 58) });

const easeInOut = (x: number): number => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/* ================================================================== illustrations */

const INK = P.ink;
const ol = (w = 3) => stroke(INK, w);

/** Small hand-drawn picture for a region card (viewBox 0 0 240 150). */
function motifArt(r: Region): string {
  const c = r.color;
  const bg = (top: string, bottom: string) =>
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>` +
    rect(0, 0, 240, 150, 0, 'url(#bg)');
  switch (r.motif) {
    case 'snow':
      return (
        bg('#CFE6FF', '#EEF6FF') +
        `<path d="M20 40 Q60 20 100 44 T190 34" fill="none" stroke="#B8F0D8" stroke-width="10" stroke-linecap="round" opacity="0.7"/>` +
        `<path d="M30 30 Q80 14 120 36 T220 26" fill="none" stroke="#E1CCFF" stroke-width="8" stroke-linecap="round" opacity="0.7"/>` +
        path('M-10 120 Q50 84 110 108 Q170 78 250 104 V160 H-10Z', '#F8FCFF', ol()) +
        // candy-striped North Pole
        rect(112, 50, 14, 66, 7, '#fff', ol()) +
        `<path d="M112 62 L126 54 M112 76 L126 68 M112 90 L126 82 M112 104 L126 96" stroke="#FF8FA8" stroke-width="6" stroke-linecap="round"/>` +
        rect(112, 50, 14, 66, 7, 'none', ol()) +
        circle(119, 44, 11, P.gold, ol()) +
        shine(115, 40, 4, 3, -30, 0.8) +
        // igloo
        path('M150 118 Q150 86 180 86 Q210 86 210 118Z', '#fff', ol()) +
        path('M171 118 Q171 104 180 104 Q189 104 189 118Z', '#BFD9F5', ol(2.5)) +
        `<path d="M156 104 H204 M164 94 H196" stroke="#CFE0F5" stroke-width="2.5" stroke-linecap="round"/>` +
        // tree
        path('M50 112 L64 80 L78 112Z', '#7FD18D', ol()) +
        path('M54 92 L64 66 L74 92Z', '#7FD18D', ol()) +
        path('M58 76 Q64 70 70 76 Q64 80 58 76Z', '#fff') +
        sparkle(30, 70, 6) + sparkle(210, 60, 7) + sparkle(90, 34, 5) + sparkle(160, 46, 5)
      );
    case 'island':
      return (
        bg('#FFE3F0', '#D8F1FF') +
        rainbow(160, 92, 58, 6.5, P.rainbow, 0.9) +
        circle(48, 36, 16, P.lemon, ol(2.5)) +
        rect(0, 92, 240, 58, 0, '#A9E2FF') +
        `<path d="M0 104 Q20 98 40 104 T80 104 T120 104 T160 104 T200 104 T240 104" fill="none" stroke="#fff" stroke-width="3" opacity="0.8"/>` +
        path('M40 112 Q120 72 200 112 Q120 126 40 112Z', '#FFE7B0', ol()) +
        path('M58 108 Q120 82 186 108', 'none', { stroke: '#B8EBA6', 'stroke-width': 8, 'stroke-linecap': 'round' }) +
        // palm
        path('M112 106 Q108 80 122 56', 'none', { stroke: P.woodDeep, 'stroke-width': 12, 'stroke-linecap': 'round' }) +
        path('M112 106 Q108 80 122 56', 'none', { stroke: P.wood, 'stroke-width': 6, 'stroke-linecap': 'round' }) +
        path('M122 56 Q100 40 80 56 Q100 50 122 58Z', '#7FD18D', ol(2.5)) +
        path('M122 56 Q142 36 164 50 Q142 46 122 58Z', '#7FD18D', ol(2.5)) +
        path('M122 56 Q112 32 124 22 Q122 40 124 56Z', '#9BE0A6', ol(2.5)) +
        path('M122 56 Q150 58 156 76 Q140 62 122 58Z', '#9BE0A6', ol(2.5)) +
        circle(118, 60, 5, '#C99A6E', ol(2)) +
        circle(127, 61, 5, '#C99A6E', ol(2)) +
        sparkle(200, 30, 6) + sparkle(84, 26, 5)
      );
    case 'canyon':
      return (
        bg('#FFE6C9', '#FFF4E4') +
        circle(186, 38, 18, P.lemon, ol(2.5)) +
        path('M-10 150 V78 Q0 70 20 70 H70 Q80 70 80 80 V96 H110 Q118 96 118 104 V150Z', '#F7A67C', ol()) +
        path('M120 150 V64 Q120 56 130 56 H178 Q188 56 188 66 V90 H230 Q240 90 250 96 V150Z', '#FFB98E', ol()) +
        `<path d="M0 92 H70 M130 76 H182 M130 92 H186 M190 108 H240" stroke="#E98B64" stroke-width="3" stroke-linecap="round" opacity="0.6"/>` +
        path('M-10 150 V124 Q60 112 120 124 T250 120 V150Z', '#FFD9A8', ol()) +
        // cactus
        rect(96, 92, 16, 44, 8, '#8FD9A0', ol()) +
        path('M96 112 H88 Q82 112 82 106 V98', 'none', { stroke: INK, 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) +
        path('M96 112 H88 Q82 112 82 106 V98', 'none', { stroke: '#8FD9A0', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) +
        path('M112 118 H118 Q124 118 124 112 V106', 'none', { stroke: INK, 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) +
        path('M112 118 H118 Q124 118 124 112 V106', 'none', { stroke: '#8FD9A0', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) +
        circle(104, 90, 4, P.pink, ol(2))
      );
    case 'rainforest':
      return (
        bg('#D5F5E0', '#F0FFF5') +
        // waterfall
        rect(150, 20, 36, 120, 10, '#BFE8FF', ol()) +
        `<path d="M160 30 V120 M170 26 V128 M178 34 V116" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.9"/>` +
        ellipse(168, 136, 34, 10, '#BFE8FF', ol()) +
        // leaves
        g(ellipse(0, 0, 40, 16, '#7FD18D', ol()) + path('M-36 0 H36', 'none', { stroke: '#5FB874', 'stroke-width': 3 }), { transform: 'translate(46 50) rotate(-30)' }) +
        g(ellipse(0, 0, 44, 17, '#9BE0A6', ol()) + path('M-40 0 H40', 'none', { stroke: '#6CC283', 'stroke-width': 3 }), { transform: 'translate(70 112) rotate(20)' }) +
        g(ellipse(0, 0, 38, 15, '#62BE78', ol()) + path('M-34 0 H34', 'none', { stroke: '#4CA765', 'stroke-width': 3 }), { transform: 'translate(220 70) rotate(-60)' }) +
        g(ellipse(0, 0, 36, 14, '#9BE0A6', ol()) + path('M-32 0 H32', 'none', { stroke: '#6CC283', 'stroke-width': 3 }), { transform: 'translate(118 40) rotate(25)' }) +
        // flowers
        star(110, 100, 11, P.pink, { points: 5, inner: 0.6, outline: INK, width: 2.5 }) +
        circle(110, 100, 4, P.lemon) +
        star(28, 118, 9, '#FFB37A', { points: 5, inner: 0.6, outline: INK, width: 2.5 }) +
        circle(28, 118, 3.5, P.lemon) +
        sparkle(210, 24, 5) + sparkle(130, 132, 5)
      );
    case 'castle':
      return (
        bg('#E9DEFF', '#FFF0FA') +
        cloud(50, 36, 0.32) + cloud(196, 28, 0.26) +
        path('M-10 150 V122 Q120 96 250 122 V150Z', '#B8EBA6', ol()) +
        rect(82, 66, 76, 58, 6, '#FFF4FB', ol()) +
        path('M82 66 V56 H94 V66 M106 66 V56 H118 V66 M130 66 V56 H142 V66 M146 66 V56 H158 V66', '#FFF4FB', ol()) +
        rect(62, 50, 26, 76, 6, '#FFF4FB', ol()) +
        rect(152, 50, 26, 76, 6, '#FFF4FB', ol()) +
        path('M58 52 L75 18 L92 52Z', '#FFB8D6', ol()) +
        path('M148 52 L165 18 L182 52Z', '#FFB8D6', ol()) +
        path('M75 18 V6 M165 18 V6', 'none', ol(2.5)) +
        path('M75 6 L88 10 L75 14Z', P.gold, ol(2)) +
        path('M165 6 L178 10 L165 14Z', P.gold, ol(2)) +
        path('M108 124 V104 Q120 90 132 104 V124Z', '#C6B3FF', ol()) +
        circle(75, 76, 5, '#C6B3FF', ol(2)) +
        circle(165, 76, 5, '#C6B3FF', ol(2)) +
        heart(120, 80, 6, '#FF8FB1')
      );
    case 'savanna':
      return (
        bg('#FFEFC2', '#FFF8E6') +
        circle(170, 64, 34, '#FFD66B', { opacity: 0.85 }) +
        path('M-10 150 V112 Q60 100 120 110 T250 106 V150Z', '#F4D27A', ol()) +
        // acacia
        path('M88 112 Q92 80 84 64 M92 90 Q104 78 116 68', 'none', { stroke: INK, 'stroke-width': 12, 'stroke-linecap': 'round' }) +
        path('M88 112 Q92 80 84 64 M92 90 Q104 78 116 68', 'none', { stroke: P.woodDeep, 'stroke-width': 6, 'stroke-linecap': 'round' }) +
        path('M40 64 Q50 42 84 46 Q100 32 128 42 Q156 40 160 58 Q150 70 120 66 Q90 74 60 70 Q40 72 40 64Z', '#8FD9A0', ol()) +
        // grass tufts
        `<path d="M30 124 l4 -12 l3 12 l4 -9 l3 9 M180 128 l4 -12 l3 12 l4 -9 l3 9 M140 120 l3 -9 l3 9" fill="none" stroke="#C9A24A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="M176 30 q5 -5 10 0 q5 -5 10 0 M200 44 q4 -4 8 0 q4 -4 8 0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`
      );
    case 'lantern': {
      const lantern = (x: number, y: number, col: string) =>
        path(`M${x} ${y - 30} V${y - 20}`, 'none', ol(2.5)) +
        rect(x - 9, y - 22, 18, 6, 3, P.gold, ol(2)) +
        ellipse(x, y, 22, 18, col, ol()) +
        path(`M${x - 8} ${y - 16} Q${x - 13} ${y} ${x - 8} ${y + 16} M${x + 8} ${y - 16} Q${x + 13} ${y} ${x + 8} ${y + 16}`, 'none', { stroke: darken(col, 0.25), 'stroke-width': 2.5 }) +
        rect(x - 9, y + 16, 18, 6, 3, P.gold, ol(2)) +
        path(`M${x} ${y + 22} V${y + 34}`, 'none', { stroke: P.goldDeep, 'stroke-width': 3, 'stroke-linecap': 'round' }) +
        shine(x - 9, y - 6, 5, 7, 20, 0.6);
      return (
        bg('#D9C8FF', '#FFE0EC') +
        sparkle(30, 30, 5) + sparkle(210, 22, 6) + sparkle(120, 16, 4) + star(190, 120, 6, '#fff', { outline: '#fff' }) +
        path('M-10 22 Q60 52 120 34 Q180 18 250 44', 'none', ol(2.5)) +
        lantern(50, 70, '#FF8F9E') +
        lantern(120, 66, '#FFB37A') +
        lantern(190, 74, '#F47C8C') +
        path('M-10 150 V132 Q120 118 250 132 V150Z', '#C6B3FF', ol())
      );
    }
    case 'reef':
      return (
        bg('#BDEBFF', '#9FD8F5') +
        `<path d="M0 22 Q20 16 40 22 T80 22 T120 22 T160 22 T200 22 T240 22" fill="none" stroke="#fff" stroke-width="3" opacity="0.8"/>` +
        path('M-10 150 V128 Q120 110 250 128 V150Z', '#FFE7B0', ol()) +
        // corals
        path('M50 130 V100 M50 112 Q36 104 38 88 M50 106 Q62 98 60 82', 'none', { stroke: INK, 'stroke-width': 12, 'stroke-linecap': 'round' }) +
        path('M50 130 V100 M50 112 Q36 104 38 88 M50 106 Q62 98 60 82', 'none', { stroke: '#FF9DBB', 'stroke-width': 6, 'stroke-linecap': 'round' }) +
        path('M190 132 Q170 120 176 98 Q190 92 196 108 Q204 92 216 100 Q222 120 190 132Z', '#C6B3FF', ol()) +
        // fish
        g(path('M22 0 L36 -10 L36 10Z', '#FFB37A', ol(2.5)) + ellipse(0, 0, 24, 15, '#FFD66B', ol()) + circle(-11, -3, 3, INK) + path('M2 -14 Q6 0 2 14', 'none', { stroke: '#FFB37A', 'stroke-width': 3 }), { transform: 'translate(120 70)' }) +
        g(path('M-16 0 L-26 -7 L-26 7Z', '#9CC9FF', ol(2)) + ellipse(0, 0, 16, 10, '#C2E7FF', ol(2.5)) + circle(7, -2, 2.2, INK), { transform: 'translate(168 48)' }) +
        circle(96, 40, 5, '#fff', { opacity: 0.7, ...ol(1.5) }) + circle(104, 26, 3.5, '#fff', { opacity: 0.7, ...ol(1.5) })
      );
    case 'penguin':
      return (
        bg('#DCE6FF', '#F4F8FF') +
        sparkle(36, 30, 6) + sparkle(200, 26, 5) + sparkle(220, 70, 4) +
        path('M20 128 Q24 108 60 106 H190 Q222 108 224 128 Q120 140 20 128Z', '#F8FCFF', ol()) +
        path('M-10 150 V134 Q120 124 250 134 V150Z', '#9CC9FF', ol()) +
        // penguin
        ellipse(108, 116, 12, 5, '#FFB37A', ol(2.5)) + ellipse(132, 116, 12, 5, '#FFB37A', ol(2.5)) +
        path('M120 38 Q92 38 88 76 Q86 108 120 114 Q154 108 152 76 Q148 38 120 38Z', '#5C5A8A', ol()) +
        path('M120 56 Q100 58 100 82 Q100 106 120 108 Q140 106 140 82 Q140 58 120 56Z', '#fff') +
        path('M88 70 Q74 84 80 96', 'none', { stroke: INK, 'stroke-width': 12, 'stroke-linecap': 'round' }) +
        path('M88 70 Q74 84 80 96', 'none', { stroke: '#5C5A8A', 'stroke-width': 6, 'stroke-linecap': 'round' }) +
        path('M152 70 Q166 84 160 96', 'none', { stroke: INK, 'stroke-width': 12, 'stroke-linecap': 'round' }) +
        path('M152 70 Q166 84 160 96', 'none', { stroke: '#5C5A8A', 'stroke-width': 6, 'stroke-linecap': 'round' }) +
        face({ x: 120, y: 64, s: 0.62, mood: 'happy', gap: 13 }) +
        path('M114 74 L126 74 L120 81Z', '#FFB37A', ol(2)) +
        shine(104, 50, 7, 4, -30, 0.35) +
        path('M106 44 Q120 30 134 44', 'none', { stroke: lighten(c, 0.1), 'stroke-width': 7, 'stroke-linecap': 'round' })
      );
  }
}

/** Map pin (viewBox 0 0 60 72, tip at 30,70). */
function pinArt(r: Region): string {
  const open = r.worlds.length > 0;
  const fill = open ? r.color : lighten(r.color, 0.35);
  const dot = darken(r.color, 0.45);
  const mark = open ? star(30, 27, 9.5, P.gold, { inner: 0.52, outline: INK, width: 2.2 }) : circle(22, 27.5, 2.7, dot) + circle(30, 27.5, 2.7, dot) + circle(38, 27.5, 2.7, dot);
  return (
    ellipse(30, 68, 9, 3.2, INK, { opacity: 0.18 }) +
    path('M30 69 C22 56 8 46 8 28 A22 22 0 0 1 52 28 C52 46 38 56 30 69Z', fill, { ...ol(3.2) }) +
    circle(30, 27, 13.5, '#fff', { opacity: open ? 1 : 0.85 }) +
    ellipse(20, 15, 6, 3.6, '#fff', { opacity: 0.55, transform: 'rotate(-35 20 15)' }) +
    mark
  );
}

/** "Coming soon!" ribbon with notched ends (viewBox 0 0 200 44, stretched to fit its text). */
const RIBBON =
  '<path class="rb-tail" d="M2 12 H30 V40 H2 L12 26Z"/><path class="rb-tail" d="M198 12 H170 V40 H198 L188 26Z"/>' +
  '<path class="rb-band" d="M18 4 H182 V34 H18Z"/>';

/** The buddy's hot-air balloon (viewBox 0 0 160 206; basket bottom at 80,202). */
function balloonArt(b: Buddy): string {
  const col = b.color;
  const soft = lighten(col, 0.6);
  const env = 'M80 2 C124 2 148 32 146 62 C144 86 118 98 104 108 L56 108 C42 98 16 86 14 62 C12 32 36 2 80 2Z';
  return (
    `<defs><clipPath id="envc"><path d="${env}"/></clipPath>` +
    `<radialGradient id="env" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="${lighten(col, 0.3)}"/><stop offset="1" stop-color="${col}"/></radialGradient></defs>` +
    // envelope with soft gores and a sunny band
    path(env, 'url(#env)') +
    `<g clip-path="url(#envc)">` +
    path('M80 0 C60 26 54 70 64 112 L96 112 C106 70 100 26 80 0Z', soft) +
    path('M80 0 C30 20 26 70 40 112 L30 112 C10 70 20 20 80 0Z', soft) +
    path('M80 0 C130 20 134 70 120 112 L130 112 C150 70 140 20 80 0Z', soft) +
    `<path d="M0 74 Q20 66 40 74 T80 74 T120 74 T160 74 V88 Q140 80 120 88 T80 88 T40 88 T0 88Z" fill="${P.lemon}"/>` +
    `</g>` +
    path(env, 'none', ol(3.5)) +
    ellipse(46, 34, 12, 19, '#fff', { opacity: 0.55, transform: 'rotate(25 46 34)' }) +
    star(80, 46, 10, P.gold, { inner: 0.5, outline: INK, width: 2.2 }) +
    // ropes
    path('M58 108 L54 150 M102 108 L106 150', 'none', { stroke: INK, 'stroke-width': 2.8, 'stroke-linecap': 'round' }) +
    rect(58, 103, 44, 9, 4.5, darken(col, 0.1), ol(2.6)) +
    // the buddy riding in the basket
    `<svg x="28" y="66" width="104" height="104" viewBox="0 0 200 200">${b.draw('joy')}</svg>` +
    // basket
    path('M48 152 H112 L106 196 Q105 202 99 202 H61 Q55 202 54 196Z', P.wood, ol(3.2)) +
    path('M52 166 H108 M53 181 H107 M70 156 V200 M90 156 V200', 'none', { stroke: P.woodDeep, 'stroke-width': 2.2, opacity: 0.7 }) +
    rect(42, 144, 76, 12, 6, '#F0C99F', ol(3))
  );
}

/* ================================================================== screen */

export function globeScreen(pid: string): Screen {
  const profile = store.profile(pid)!;
  const buddy = getBuddy(profile.buddy);
  const playable = REGIONS.filter((r) => r.worlds.length > 0);
  let home: Destination = findRegion(store.location(pid) ?? '') ?? findRegion('north-pole') ?? playable[0] ?? REGIONS[0];
  const reduce = reducedMotion();

  const el = h('div', { class: 'screen worlds globe' });
  const top = h(
    'header',
    { class: 'topbar' },
    button({ label: t('nav.changePlayer'), icon: 'home', cls: 'btn-round', onTap: () => go({ name: 'home' }) }),
    playerChip(pid),
    button({ label: t('nav.stickers'), icon: 'book', cls: 'btn-round', onTap: () => go({ name: 'stickers', pid }) }),
  );
  const head = h('div', { class: 'globe-head' }, h('h1', { class: 'screen-title' }, t('globe.title')), h('p', { class: 'globe-hint' }, t('globe.spin')));
  const stage = h('div', { class: 'globe-stage' });
  const body = h('div', { class: 'globe-body' }, head, stage);

  /* ---------- SVG skeleton */
  const ns = nextPrefix('gl');
  const gsvg = svg(
    `<defs>
      <radialGradient id="${ns}-ocean" cx="0.36" cy="0.32" r="0.78">
        <stop offset="0" stop-color="#E4F5FF"/><stop offset="0.55" stop-color="#B5DEFF"/><stop offset="1" stop-color="#8EC3F5"/>
      </radialGradient>
      <radialGradient id="${ns}-shade" cx="0.36" cy="0.3" r="0.8">
        <stop offset="0.5" stop-color="#3D2C52" stop-opacity="0"/><stop offset="1" stop-color="#3D2C52" stop-opacity="0.2"/>
      </radialGradient>
      <radialGradient id="${ns}-hi" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fff" stop-opacity="0.75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${ns}-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.82" stop-color="#fff" stop-opacity="0.85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="${ns}-clip"><circle class="gl-clipc"/></clipPath>
    </defs>
    <ellipse class="gl-shadow" fill="#3D2C52" opacity="0.1"/>
    <circle class="gl-halo" fill="url(#${ns}-halo)"/>
    <circle class="gl-ocean" fill="url(#${ns}-ocean)"/>
    <g clip-path="url(#${ns}-clip)">
      <path class="gl-grid" fill="none" stroke="#fff" stroke-linecap="round"/>
      <g class="gl-land" stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"></g>
      <g class="gl-rainbow"></g>
    </g>
    <circle class="gl-shade" fill="url(#${ns}-shade)"/>
    <ellipse class="gl-hi" fill="url(#${ns}-hi)"/>
    <circle class="gl-rim" fill="none" stroke="${INK}"/>
    <path class="gl-trail" fill="none" stroke="#fff" stroke-linecap="round"/>`,
    '0 0 100 100',
    'globe-svg',
    { 'aria-hidden': 'true' },
  );
  const q = <T extends Element>(sel: string) => gsvg.querySelector(sel) as T;
  const clipC = q<SVGCircleElement>('.gl-clipc');
  const halo = q<SVGCircleElement>('.gl-halo');
  const ocean = q<SVGCircleElement>('.gl-ocean');
  const shade = q<SVGCircleElement>('.gl-shade');
  const rim = q<SVGCircleElement>('.gl-rim');
  const hi = q<SVGEllipseElement>('.gl-hi');
  const shadowEl = q<SVGEllipseElement>('.gl-shadow');
  const grid = q<SVGPathElement>('.gl-grid');
  const landG = q<SVGGElement>('.gl-land');
  const rainbowG = q<SVGGElement>('.gl-rainbow');
  const trail = q<SVGPathElement>('.gl-trail');

  const shapes = prepareLandmasses();
  const lands = shapes.map((s) => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('fill', s.fill);
    if (s.id === 'wonder-isles') p.setAttribute('class', 'gl-isles');
    landG.append(p);
    return p;
  });
  const gridLines = graticule(30, 30);
  rainbowG.innerHTML = rainbow(0, 0, 30, 5, P.rainbow, 0.95) + sparkle(-30, -30, 5) + sparkle(32, -26, 4);
  const islesVec = toVec3(WONDER_ISLES.lon + 7.5, WONDER_ISLES.lat - 4.5);

  /* ---------- floating clouds & sparkles */
  const sky = h('div', { class: 'globe-sky', 'aria-hidden': 'true' });
  [
    [0.12, 0.62, 46],
    [0.3, 0.9, 61],
    [0.62, 0.75, 53],
  ].forEach(([y, s, dur], i) => {
    const c = svg(cloud(80, 45, 0.5), '0 0 160 80', 'gl-cloud');
    c.style.top = `${y * 100}%`;
    c.style.setProperty('--s', String(s));
    c.style.animationDuration = `${dur}s`;
    c.style.animationDelay = `${-i * 17 - 6}s`;
    sky.append(c);
  });
  [
    [0.08, 0.2],
    [0.9, 0.16],
    [0.05, 0.78],
    [0.94, 0.7],
    [0.82, 0.92],
    [0.18, 0.95],
  ].forEach(([x, y], i) => {
    const s = svg(sparkle(10, 10, 9, '#fff'), '0 0 20 20', 'gl-spark');
    s.style.left = `${x * 100}%`;
    s.style.top = `${y * 100}%`;
    s.style.animationDelay = `${i * 0.55}s`;
    sky.append(s);
  });

  /* ---------- pins: big teardrops for regions, small round postcards for famous places */
  const pinLayer = h('div', { class: 'globe-pins' });
  interface Marker {
    d: Destination;
    b: HTMLButtonElement;
    /** The part that scales with depth (places only; region pins scale as a whole). */
    art: HTMLElement | null;
    v: Vec3;
    shown: boolean;
    z: number;
    s: number;
  }
  const markers: Marker[] = [];
  function addMarker(d: Destination, b: HTMLButtonElement, art: HTMLElement | null): void {
    b.addEventListener('click', () => {
      if (suppressClick || busy) return;
      sound.tap();
      pulse(b, 'squish', 420);
      openDest(d);
    });
    b.addEventListener('focus', () => {
      if (b.matches(':focus-visible') && !card && !busy) spinTo(d);
    });
    pinLayer.append(b);
    markers.push({ d, b, art, v: toVec3(d.lon, d.lat), shown: true, z: -1, s: -1 });
  }
  // Each region's places follow it, so keyboard focus tours one continent at a time.
  for (const r of REGIONS) {
    const open = r.worlds.length > 0;
    addMarker(
      r,
      h(
        'button',
        { type: 'button', class: `globe-pin ${open ? 'open' : 'soon'}`, '--pc': r.color, 'aria-label': t('globe.flyTo', { region: regionName(r) }), 'data-rid': r.id },
        h('span', { class: 'pin-bob' }, svg(pinArt(r), '0 0 60 72', 'pin-svg')),
      ),
      null,
    );
    for (const p of placesIn(r.id)) {
      const pOpen = p.worlds.length > 0;
      const art = h('span', { class: 'place-bob' }, svg(placePinArt(p.id, p.color), '-22 -22 44 44', 'place-svg'));
      const label = pOpen ? t('globe.flyTo', { region: placeName(p) }) : t('place.soon', { place: placeName(p) });
      addMarker(p, h('button', { type: 'button', class: `globe-place ${pOpen ? 'open' : 'soon'}`, '--pc': p.color, 'aria-label': label, 'data-place': p.id }, art), art);
    }
  }
  const markerOf = (d: Destination) => markers.find((m) => m.d === d);

  /* ---------- balloon */
  const balloon = h('div', { class: 'globe-balloon', role: 'img', 'aria-label': t('globe.youAreHere', { name: buddy.name }) }, h('div', { class: 'balloon-bob' }, svg(namespaceIds(balloonArt(buddy), nextPrefix('bl')), '0 0 160 206', 'balloon-svg')));
  // Over a small place pin the balloon hangs lower than over a tall region pin.
  balloon.classList.toggle('at-place', isPlace(home));

  stage.append(gsvg, sky, pinLayer, balloon);
  el.append(h('div', { class: 'soft-bg' }), top, body);

  /* ---------- state */
  const view: View = viewFor(home.lon, home.lat);
  let W = 0;
  let H = 0;
  let R = 100;
  let cx = 50;
  let cy = 50;
  let pinPx = 56;
  let markPx = 30;
  /** Region pin outlines on screen this frame, flat [x, y, r, …] (reused, no garbage). */
  const bodies: number[] = [];
  let dirty = true;
  let raf = 0;
  let lastT = 0;
  let lastInteract = performance.now();
  let idleRamp = 0;
  const vel = { lon: 0, lat: 0 };
  let tween: { from: View; to: View; t0: number; dur: number; done?: () => void } | null = null;
  let travel: { from: Vec3; to: Vec3; dest: Destination; t0: number; dur: number; start: View; end: View; landed: boolean } | null = null;
  let busy = false;
  let card: { close: (instant?: boolean) => void } | null = null;
  let alive = true;

  /* ---------- layout */
  function layout(): void {
    W = stage.clientWidth;
    H = stage.clientHeight;
    if (!W || !H) return;
    // Leave head-room for the balloon above the globe and a little shadow below.
    R = Math.max(60, Math.min(W * 0.47, (H - 10) / 2.3));
    cx = W / 2;
    cy = H / 2 + R * 0.08;
    gsvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    for (const c of [clipC, ocean, shade]) {
      c.setAttribute('cx', String(cx));
      c.setAttribute('cy', String(cy));
      c.setAttribute('r', String(R));
    }
    rim.setAttribute('cx', String(cx));
    rim.setAttribute('cy', String(cy));
    rim.setAttribute('r', String(R));
    rim.setAttribute('stroke-width', String(Math.max(2.5, R * 0.014)));
    halo.setAttribute('cx', String(cx));
    halo.setAttribute('cy', String(cy));
    halo.setAttribute('r', String(R * 1.12));
    hi.setAttribute('cx', String(cx - R * 0.38));
    hi.setAttribute('cy', String(cy - R * 0.42));
    hi.setAttribute('rx', String(R * 0.36));
    hi.setAttribute('ry', String(R * 0.24));
    hi.setAttribute('transform', `rotate(-35 ${cx - R * 0.38} ${cy - R * 0.42})`);
    shadowEl.setAttribute('cx', String(cx));
    shadowEl.setAttribute('cy', String(cy + R * 1.035));
    shadowEl.setAttribute('rx', String(R * 0.62));
    shadowEl.setAttribute('ry', String(R * 0.045));
    grid.setAttribute('stroke-width', String(Math.max(1.5, R * 0.008)));
    grid.setAttribute('stroke-dasharray', `0.1 ${Math.max(5, R * 0.03)}`);
    landG.setAttribute('stroke-width', String(Math.max(2, R * 0.011)));
    trail.setAttribute('stroke-width', String(Math.max(3, R * 0.02)));
    trail.setAttribute('stroke-dasharray', `0.1 ${Math.max(8, R * 0.05)}`);
    const pinH = clamp(R * 0.2, 46, 64);
    pinPx = pinH;
    markPx = Math.round(clamp(R * 0.115, 26, 38));
    stage.style.setProperty('--pin', `${pinH}px`);
    stage.style.setProperty('--mark', `${markPx}px`);
    stage.style.setProperty('--balloon', `${clamp(R * 0.56, 92, 170)}px`);
    dirty = true;
    render(performance.now());
  }

  /* ---------- drawing */
  function render(now: number): void {
    if (!W) return;
    const m = viewRot(view);
    grid.setAttribute('d', linesPath(gridLines, m, R, cx, cy));
    shapes.forEach((s, i) => lands[i].setAttribute('d', shapePath(s.rings, m, R, cx, cy)));

    // Tiny rainbow over the Wonder Isles.
    const iv = rotateVec(islesVec, m);
    if (iv[2] > 0.08) {
      const k = (R / 300) * (0.45 + 0.55 * iv[2]);
      rainbowG.setAttribute('transform', `translate(${(cx + iv[0] * R).toFixed(1)} ${(cy - iv[1] * R).toFixed(1)}) scale(${(k * Math.max(0.35, iv[2])).toFixed(3)} ${k.toFixed(3)})`);
      rainbowG.style.display = '';
    } else rainbowG.style.display = 'none';

    // Region pins first; each leaves its teardrop outline (as circles) in `bodies`, so the small
    // place pins placed next can step a few pixels aside instead of crowding it.
    let nb = 0;
    for (let pass = 0; pass < 2; pass++) {
      for (const p of markers) {
        if (!p.art !== (pass === 0)) continue;
        const v = rotateVec(p.v, m);
        const show = v[2] > (p.art ? 0.18 : 0.12);
        if (show !== p.shown) {
          p.shown = show;
          p.b.classList.toggle('far', !show);
        }
        // Well behind the globe a pin is invisible: leave it where it faded out.
        if (!show && v[2] < -0.05) continue;
        let x = cx + v[0] * R;
        let y = cy - v[1] * R;
        const s = Math.round((0.72 + 0.28 * clamp(v[2], 0, 1)) * 100) / 100;
        // Places sit above region pins (they are small and round, and step aside), and only
        // their picture shrinks with depth: the button keeps its full 44px tap target.
        const z = (p.art ? 130 : 10) + Math.round(v[2] * 100);
        if (p.art) {
          if (show) {
            const mr = markPx * 0.5 * s;
            for (let k = 0; k < 2; k++) {
              for (let i = 0; i < nb; i += 3) {
                const dx = x - bodies[i];
                const dy = y - bodies[i + 1];
                const need = bodies[i + 2] + mr + 4;
                const d = Math.hypot(dx, dy);
                if (d >= need) continue;
                // Push straight out from the circle's centre (straight down if dead centre).
                if (d > 0.01) {
                  x = bodies[i] + (dx * need) / d;
                  y = bodies[i + 1] + (dy * need) / d;
                } else y = bodies[i + 1] + need;
              }
            }
          }
          p.b.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
          if (s !== p.s) p.art.style.scale = String(s);
        } else {
          p.b.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s})`;
          if (show) {
            // The teardrop as three circles: round head, waist, tip.
            const ph = pinPx * s;
            bodies[nb++] = x;
            bodies[nb++] = y - ph * 0.6;
            bodies[nb++] = ph * 0.32;
            bodies[nb++] = x;
            bodies[nb++] = y - ph * 0.32;
            bodies[nb++] = ph * 0.2;
            bodies[nb++] = x;
            bodies[nb++] = y - ph * 0.1;
            bodies[nb++] = ph * 0.1;
          }
        }
        p.s = s;
        if (z !== p.z) p.b.style.zIndex = String((p.z = z));
      }
    }

    // Balloon: above home, or flying.
    let bv: Vec3;
    let lift = 0;
    if (travel) {
      const k = clamp((now - travel.t0) / travel.dur, 0, 1);
      const e = easeInOut(k);
      bv = rotateVec(slerp(travel.from, travel.to, e), m);
      lift = 0.16 * Math.sin(Math.PI * e);
      // Dotted trail of where we have been.
      const pts: string[] = [];
      const steps = 40;
      let open = false;
      for (let i = 0; i <= steps; i++) {
        const tt = (e * i) / steps;
        const v = rotateVec(slerp(travel.from, travel.to, tt), m);
        const l = 1 + 0.16 * Math.sin(Math.PI * tt);
        const vis = v[2] > 0 || Math.hypot(v[0], v[1]) * l > 1.02;
        if (!vis) {
          open = false;
          continue;
        }
        pts.push(`${open ? 'L' : 'M'}${(cx + v[0] * R * l).toFixed(1)} ${(cy - v[1] * R * l).toFixed(1)}`);
        open = true;
      }
      trail.setAttribute('d', pts.join(''));
    } else {
      bv = rotateVec(toVec3(home.lon, home.lat), m);
    }
    const l = 1 + lift;
    const bx = cx + bv[0] * R * l;
    const by = cy - bv[1] * R * l;
    const bVisible = travel ? bv[2] > -0.2 || Math.hypot(bv[0], bv[1]) * l > 1.02 : bv[2] > 0.12;
    const bs = travel ? 1 : 0.78 + 0.22 * clamp(bv[2], 0, 1);
    balloon.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0) scale(${bs.toFixed(3)})`;
    balloon.classList.toggle('far', !bVisible);
    dirty = false;
  }

  /* ---------- animation loop */
  function frame(now: number): void {
    if (!alive) return;
    const dt = Math.min(50, now - (lastT || now));
    lastT = now;
    if (travel) {
      const k = clamp((now - travel.t0) / travel.dur, 0, 1);
      // The globe turns under the balloon with the same easing, so the balloon glides across
      // the middle while the world rolls by.
      const e = easeInOut(k);
      view.lon = travel.start.lon + lonDelta(travel.start.lon, travel.end.lon) * e;
      view.lat = travel.start.lat + (travel.end.lat - travel.start.lat) * e;
      dirty = true;
      if (k >= 1 && !travel.landed) land();
    } else if (tween) {
      const k = clamp((now - tween.t0) / tween.dur, 0, 1);
      const e = easeInOut(k);
      view.lon = tween.from.lon + lonDelta(tween.from.lon, tween.to.lon) * e;
      view.lat = tween.from.lat + (tween.to.lat - tween.from.lat) * e;
      dirty = true;
      if (k >= 1) {
        const done = tween.done;
        tween = null;
        lastInteract = now;
        done?.();
      }
    } else if (!dragging) {
      const speed = Math.hypot(vel.lon, vel.lat);
      if (speed > 0.0005 && !reduce) {
        view.lon += vel.lon * dt;
        view.lat = clamp(view.lat + vel.lat * dt, -TILT, TILT);
        const decay = Math.pow(0.94, dt / 16.7);
        vel.lon *= decay;
        vel.lat *= decay;
        dirty = true;
        lastInteract = now;
        idleRamp = 0;
      } else if (!card && !reduce && now - lastInteract > IDLE_DELAY) {
        idleRamp = Math.min(1, idleRamp + dt / 1500);
        view.lon += IDLE_SPEED * idleRamp * dt;
        dirty = true;
      }
    }
    view.lon = ((view.lon % 360) + 540) % 360 - 180;
    if (dirty) render(now);
    raf = requestAnimationFrame(frame);
  }

  /* ---------- dragging */
  let dragging = false;
  let suppressClick = false;
  let ptr: { id: number; x0: number; y0: number; x: number; y: number; t: number; moved: boolean } | null = null;

  function onDown(e: PointerEvent): void {
    if (ptr || busy || (e.pointerType === 'mouse' && e.button !== 0)) return;
    ptr = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
    suppressClick = false;
    vel.lon = 0;
    vel.lat = 0;
    lastInteract = performance.now();
    idleRamp = 0;
  }
  function onMove(e: PointerEvent): void {
    if (!ptr || e.pointerId !== ptr.id) return;
    const now = performance.now();
    if (!ptr.moved && Math.hypot(e.clientX - ptr.x0, e.clientY - ptr.y0) >= TAP_SLOP) {
      ptr.moved = true;
      dragging = true;
      tween = null;
      stage.classList.add('dragging');
    }
    if (ptr.moved) {
      const dx = e.clientX - ptr.x;
      const dy = e.clientY - ptr.y;
      const k = 57.2958 / R; // pixels → degrees at the centre of the disk
      const dLon = -dx * k;
      const dLat = dy * k;
      view.lon += dLon;
      view.lat = clamp(view.lat + dLat, -TILT, TILT);
      const dt = Math.max(1, now - ptr.t);
      vel.lon = vel.lon * 0.6 + (dLon / dt) * 0.4;
      vel.lat = vel.lat * 0.6 + (dLat / dt) * 0.4;
      dirty = true;
      e.preventDefault();
    }
    ptr.x = e.clientX;
    ptr.y = e.clientY;
    ptr.t = now;
    lastInteract = now;
  }
  function onUp(e: PointerEvent): void {
    if (!ptr || e.pointerId !== ptr.id) return;
    if (ptr.moved) {
      suppressClick = true;
      window.setTimeout(() => (suppressClick = false), 0);
      // A finger that stopped before lifting should not fling the globe.
      if (performance.now() - ptr.t > 90) {
        vel.lon = 0;
        vel.lat = 0;
      }
      const maxV = 0.5;
      vel.lon = clamp(vel.lon, -maxV, maxV);
      vel.lat = clamp(vel.lat, -maxV, maxV);
    }
    dragging = false;
    stage.classList.remove('dragging');
    ptr = null;
    lastInteract = performance.now();
  }
  stage.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove, { passive: false });
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  /* ---------- actions */
  function spinTo(d: Destination, done?: () => void): void {
    const to = viewFor(d.lon, d.lat);
    vel.lon = 0;
    vel.lat = 0;
    const dist = Math.hypot(lonDelta(view.lon, to.lon), to.lat - view.lat);
    if (reduce || dist < 0.5) {
      view.lon = to.lon;
      view.lat = to.lat;
      dirty = true;
      tween = null;
      done?.();
      return;
    }
    tween = { from: { ...view }, to, t0: performance.now(), dur: clamp(500 + dist * 5, 550, 1300), done };
  }

  function openDest(d: Destination): void {
    if (isPlace(d)) voice.say(d.worlds.length ? `${placeName(d)}! ${placeTeaser(d)}` : `${placeTeaser(d)} ${t('place.soonSay')}`);
    else if (!d.worlds.length) voice.say(t('globe.soonSay', { region: regionName(d) }));
    else voice.say(regionName(d));
    spinTo(d, () => alive && !card && showCard(d));
  }

  /** A region card, or — for a famous place — a postcard with a stamp and a teaser line. */
  function showCard(d: Destination): void {
    const open = d.worlds.length > 0;
    const place: Place | null = isPlace(d) ? d : null;
    const name = regionName(d);
    const overlay = h('div', { class: 'modal globe-modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': place ? t('place.postcard', { place: name }) : name });
    // Anything that is not a place is one of REGIONS, which carry a motif.
    const picture = place ? postcardArt(place.id) : motifArt(d as Region);
    const art = h('div', { class: 'gc-art' }, svg(namespaceIds(picture, nextPrefix('mo')), '0 0 240 150', 'gc-art-svg', { preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' }));
    const closeBtn = button({ label: t('globe.close'), icon: 'close', cls: 'btn-round btn-small gc-close', onTap: () => close() });
    const info = h('div', { class: 'gc-info' }, h('h2', { class: 'gc-name' }, name));
    let front: HTMLElement = art;
    if (place) {
      front = h('div', { class: 'pc-front' }, art, h('span', { class: 'pc-stamp', 'aria-hidden': 'true' }, svg(namespaceIds(stampArt(place.id, place.color), nextPrefix('st')), '0 0 64 76', 'pc-stamp-svg')));
      // The ribbon hangs over the picture's lower edge (or, in short layouts, sits under the text).
      if (!open) info.prepend(h('p', { class: 'pc-ribbon' }, svg(RIBBON, '0 0 200 44', 'pc-ribbon-svg', { preserveAspectRatio: 'none', 'aria-hidden': 'true' }), h('span', { class: 'pc-ribbon-text' }, t('globe.comingSoon'))));
      const region = findRegion(place.region);
      if (region) info.append(h('p', { class: 'pc-region', '--dc': region.color }, h('span', { class: 'pc-dot', 'aria-hidden': 'true' }), regionName(region)));
      const listen = button({ label: t('place.listen'), icon: 'sound', cls: 'btn-round btn-small pc-listen', onTap: () => voice.say(placeTeaser(place)) });
      info.append(h('div', { class: 'pc-teaser' }, h('p', {}, placeTeaser(place)), listen));
    }
    let goBtn: HTMLButtonElement | null = null;
    if (open) {
      info.append(h('p', { class: 'gc-sub' }, t('region.worlds', { region: name })));
      const list = h('ul', { class: 'gc-worlds' });
      for (const id of d.worlds) {
        const w = findWorld(id);
        if (!w) continue;
        list.append(
          h(
            'li',
            { class: 'gc-world', '--accent': w.theme.accent },
            h('span', { class: 'gc-thumb' }, svg(namespaceIds(w.cover(), nextPrefix('gc')), '0 0 800 600', 'gc-thumb-svg', { preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' })),
            h('span', { class: 'gc-wname' }, w.name),
          ),
        );
      }
      goBtn = button({ label: t('globe.go'), icon: 'play', text: t('globe.go'), cls: 'btn-primary gc-go', onTap: () => fly(d) });
      info.append(list, goBtn);
    } else if (!place) {
      info.append(h('p', { class: 'gc-soon' }, h('span', { class: 'gc-lock', html: icon('lock') }), t('globe.comingSoon')));
    }
    const kind = `${open ? 'is-open' : 'is-soon'}${place ? ' is-postcard' : ''}`;
    const cardEl = h('div', { class: `modal-card globe-card ${kind}`, '--rc': d.color, '--rc-soft': lighten(d.color, 0.7) }, front, closeBtn, info);
    overlay.append(cardEl);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    function close(instant = false): void {
      if (!card) return;
      card = null;
      document.removeEventListener('keydown', onKey);
      lastInteract = performance.now();
      if (instant) overlay.remove();
      else {
        overlay.classList.add('out');
        window.setTimeout(() => overlay.remove(), 250);
      }
      markerOf(d)?.b.focus({ preventScroll: true });
    }
    overlay.addEventListener('click', (e) => e.target === overlay && close());
    document.addEventListener('keydown', onKey);
    document.body.append(overlay);
    card = { close };
    requestAnimationFrame(() => overlay.classList.add('show'));
    (goBtn ?? closeBtn).focus({ preventScroll: true });
  }

  function fly(d: Destination): void {
    if (busy) return;
    busy = true;
    card?.close(true);
    if (reduce) {
      sound.whoosh();
      store.setLocation(pid, d.id);
      go({ name: 'region', pid, rid: d.id });
      return;
    }
    const from = toVec3(home.lon, home.lat);
    const to = toVec3(d.lon, d.lat);
    const dist = Math.acos(clamp(from[0] * to[0] + from[1] * to[1] + from[2] * to[2], -1, 1)) / DEG;
    vel.lon = 0;
    vel.lat = 0;
    const takeOff = () => {
      if (!alive) return;
      sound.whoosh();
      tween = null;
      travel = { from, to, dest: d, t0: performance.now(), dur: dist < 1 ? 900 : clamp(1300 + dist * 12, 1500, 2800), start: { ...view }, end: viewFor(d.lon, d.lat), landed: false };
      balloon.classList.add('flying');
    };
    // First swing round to where the balloon is, so the flight starts in view.
    const start = viewFor(home.lon, home.lat);
    const off = Math.hypot(lonDelta(view.lon, start.lon), start.lat - view.lat);
    if (dist >= 1 && off > 2) tween = { from: { ...view }, to: start, t0: performance.now(), dur: clamp(350 + off * 4, 450, 900), done: takeOff };
    else takeOff();
  }

  function land(): void {
    if (!travel) return;
    travel.landed = true;
    const d = travel.dest;
    home = d;
    store.setLocation(pid, d.id);
    sound.reward();
    balloon.classList.remove('flying');
    balloon.classList.toggle('at-place', isPlace(d));
    pulse(balloon, 'gl-land', 700);
    // Places with worlds open on the region route too (findRegion knows about places).
    window.setTimeout(() => alive && go({ name: 'region', pid, rid: d.id }), 650);
  }

  const ro = new ResizeObserver(layout);
  ro.observe(stage);

  return {
    el,
    music: 'home',
    enter() {
      layout();
      lastT = 0;
      raf = requestAnimationFrame(frame);
      voice.say(t('globe.title'));
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      card?.close(true);
    },
  };
}
