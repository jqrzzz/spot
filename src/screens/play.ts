/**
 * The game screen. Two renders of the same scene sit side by side (or stacked on tall
 * screens). Taps are resolved purely from each level's explicit difference data.
 */
import type { Difference, Point } from '../core/types.ts';
import { SCENE_H, SCENE_W } from '../core/types.ts';
import { findLevel } from '../worlds/registry.ts';
import { changedIn, newSeed, planRound, type Round } from '../core/select.ts';
import { pickHit, shapeRing } from '../core/hit.ts';
import { nextPrefix, sceneMarkup } from '../core/scene.ts';
import { store } from '../core/storage.ts';
import { buzz, sound } from '../core/audio.ts';
import { voice } from '../core/voice.ts';
import { getBuddy } from '../identity/buddies.ts';
import { icon } from '../identity/icons.ts';
import { button, h, pulse, reducedMotion, svg, svgNode, wait } from '../ui/dom.ts';
import { go, type Screen } from '../ui/router.ts';
import { celebrate } from './celebrate.ts';
import { addStrings, t } from '../core/i18n.ts';
import { isBig, line, quip } from '../core/persona.ts';

/** Big-kid / challenge mode (10+): strikes per run, one extra difference, hints per run. */
export const CHALLENGE = { hearts: 3, extra: 1, hints: 1 } as const;
const MISS_DEBOUNCE_MS = 450;
const MISS_DEBOUNCE_PX = 40;

addStrings({
  en: {
    'ch.hearts': '{n} of {total} strikes',
    'ch.intro': 'Challenge! Find {n} differences. Three strikes and you’re out. Ready?',
    'ch.strike': 'Strike {n}!',
    'ch.outTitle': 'Strike three! You’re out!',
    'ch.outText': 'The picture got reshuffled. New differences are hiding.',
    'ch.tryAgain': 'Try again',
    'ch.noHints': 'No more hints this time. You can do it!',
    'ch.hintsLeft': '{n} hint left',
    'layout.auto': 'Pictures: automatic',
    'layout.side': 'Pictures: side by side',
    'layout.stack': 'Pictures: top and bottom',
  },
  es: {
    'ch.hearts': '{n} de {total} strikes',
    'ch.intro': '¡Desafío! Encuentra {n} diferencias. Tres strikes y quedas fuera. ¿Listo?',
    'ch.strike': '¡Strike {n}!',
    'ch.outTitle': '¡Strike tres! ¡Fuera!',
    'ch.outText': 'El dibujo cambió. Hay diferencias nuevas escondidas.',
    'ch.tryAgain': 'Otra vez',
    'ch.noHints': 'No hay más pistas esta vez. ¡Tú puedes!',
    'ch.hintsLeft': 'Queda {n} pista',
    'layout.auto': 'Dibujos: automático',
    'layout.side': 'Dibujos: lado a lado',
    'layout.stack': 'Dibujos: arriba y abajo',
  },
});

/** A strike slot for the challenge bar: an empty ring, or a bold red ✕ once used. */
/** Little icons for the picture-layout button. */
const LAYOUT_ICON: Record<'auto' | 'side' | 'stack', string> = {
  side: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="8" width="12" height="16" rx="3"/><rect x="17" y="8" width="12" height="16" rx="3"/></svg>',
  stack: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="3" width="18" height="12" rx="3"/><rect x="7" y="17" width="18" height="12" rx="3"/></svg>',
  auto: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="3" width="12" height="12" rx="3"/><rect x="17" y="17" width="12" height="12" rx="3"/><path d="M20 6h6v6M12 26H6v-6" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const NEXT_LAYOUT = { auto: 'stack', stack: 'side', side: 'auto' } as const;

const strikeSvg = (used: boolean): string =>
  used
    ? '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#FF4D6D" stroke="#B3123A" stroke-width="2.6"/><path d="M13 13L27 27M27 13L13 27" stroke="#fff" stroke-width="5.2" stroke-linecap="round"/></svg>'
    : '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#F4EFFB" stroke="#CFC3E6" stroke-width="2.6" stroke-dasharray="4 4"/><path d="M15 15L25 25M25 15L15 25" stroke="#DCD3EC" stroke-width="3.6" stroke-linecap="round"/></svg>';

interface View {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Pane {
  index: 0 | 1;
  el: HTMLDivElement;
  svg: SVGSVGElement;
  fx: SVGGElement;
  prefix: string;
  changed: Set<string>;
}

const FULL: View = { x: 0, y: 0, w: SCENE_W, h: SCENE_H };
const MIN_VIEW_W = SCENE_W / 3; // up to 3× zoom
const TOUCH_SLOP_PX = 24; // forgiving finger taps
const MOUSE_SLOP_PX = 10;
const NUDGE_AFTER_MS = 35000;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const choose = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

export function playScreen(pid: string, lid: string): Screen {
  const found = findLevel(lid);
  const player = store.profile(pid);
  if (!found || !player) throw new Error(`Unknown level or player: ${lid}`);
  const profile = player;
  const { world, index } = found;
  const level = world.levels[index];
  const buddy = getBuddy(profile.buddy);
  const challenge = !!profile.challenge;
  // Big kids find more: the level's bigCount (up to 11), or one more than little kids.
  const extra = challenge ? (level.bigCount ? Math.max(0, level.bigCount - level.findCount) : CHALLENGE.extra) : 0;

  /* ---------------------------------------------------------------- round */
  const progress = store.progress(pid);
  const firstEver = Object.keys(progress.levels).length === 0 && !progress.current;
  let round: Round;
  let resumeIds: string[] = [];
  let strikes = 0;
  if (progress.current && progress.current.levelId === lid) {
    round = planRound(level, progress.current.play, progress.current.seed, extra);
    const ids = new Set(round.diffs.map((d) => d.id));
    resumeIds = progress.current.found.filter((id) => ids.has(id));
    strikes = challenge ? Math.min(CHALLENGE.hearts - 1, progress.current.strikes ?? 0) : 0;
  } else {
    round = planRound(level, store.plays(pid, lid), newSeed(), extra);
    store.setCurrent(pid, { levelId: lid, play: round.play, seed: round.seed, found: [] });
  }
  let hintsLeft = challenge ? CHALLENGE.hints : Infinity;
  let lastMiss: { at: number; x: number; y: number } | null = null;
  const saveCurrent = () => store.setCurrent(pid, { levelId: lid, play: round.play, seed: round.seed, found: [...foundIds], strikes });
  const foundIds = new Set<string>();

  /* ---------------------------------------------------------------- state */
  let view: View = { ...FULL };
  let done = false;
  let destroyed = false;
  let calmUntil = 0;
  const misses: number[] = [];
  let lastHintAt = 0;
  let lastFindAt = performance.now();
  let bubble: HTMLElement | null = null;
  let stopCelebrate: (() => void) | null = null;
  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      if (!destroyed) fn();
    }, ms);
    timers.add(id);
  };

  /* ---------------------------------------------------------------- DOM */
  const el = h('div', {
    class: 'screen play',
    '--accent': world.theme.accent,
    '--sky1': world.theme.sky[0],
    '--sky2': world.theme.sky[1],
    '--deep': world.theme.deep,
  });

  const mapBtn = button({ label: t('nav.backMap'), icon: 'map', cls: 'btn-round', onTap: () => go({ name: 'map', pid, wid: world.id }) });
  const progressEl = h('div', { class: round.diffs.length > 7 ? 'progress many' : 'progress', role: 'status', 'aria-live': 'polite', 'aria-label': t('play.found', { n: 0, total: round.diffs.length }) });
  const heartsEl = h('div', { class: 'strikes', role: 'status', 'aria-live': 'polite' });
  const hearts = challenge
    ? Array.from({ length: CHALLENGE.hearts }, (_, i) => {
        const hEl = h('span', { class: `strike-slot ${i < strikes ? 'used' : ''}`, html: strikeSvg(i < strikes) });
        heartsEl.append(hEl);
        return hEl;
      })
    : [];
  const updateHeartsLabel = () => heartsEl.setAttribute('aria-label', t('ch.hearts', { n: strikes, total: CHALLENGE.hearts }));
  if (challenge) updateHeartsLabel();
  const slots = round.diffs.map(() => {
    const s = h('span', { class: 'slot', html: icon('star') });
    progressEl.append(s);
    return s;
  });
  const buddyBtn = h('button', { type: 'button', class: 'buddy-btn', 'aria-label': t('play.askHint', { name: buddy.name }), title: t('play.hintFrom', { name: buddy.name }) });
  const buddyHappy = svg(buddy.draw('happy'), '0 0 200 200', 'mood mood-happy');
  const buddyJoy = svg(buddy.draw('joy'), '0 0 200 200', 'mood mood-joy');
  buddyBtn.append(h('span', { class: 'buddy-glow' }), buddyHappy, buddyJoy, h('span', { class: 'buddy-tip', html: icon('sparkle') }));
  const hintCount = challenge ? h('span', { class: 'hint-count', 'aria-hidden': 'true' }, String(hintsLeft)) : null;
  if (hintCount) buddyBtn.append(hintCount);

  const layoutBtn = h('button', { type: 'button', class: 'btn btn-round layout-btn' });
  const paintLayoutBtn = () => {
    const mode = store.settings.layout;
    layoutBtn.innerHTML = `<span class="btn-icon">${LAYOUT_ICON[mode]}</span>`;
    layoutBtn.setAttribute('aria-label', t(`layout.${mode}`));
    layoutBtn.title = t(`layout.${mode}`);
  };
  paintLayoutBtn();
  layoutBtn.addEventListener('click', () => {
    sound.tap();
    pulse(layoutBtn, 'squish', 420);
    store.setSetting('layout', NEXT_LAYOUT[store.settings.layout]);
    paintLayoutBtn();
    layout();
  });
  const bar = h('header', { class: 'play-bar' }, h('div', { class: 'bar-left' }, mapBtn, layoutBtn), h('div', { class: 'bar-mid' }, progressEl, challenge ? heartsEl : null), buddyBtn);
  const stage = h('div', { class: 'stage' });
  const panes: Pane[] = [makePane(0), makePane(1)];
  const zoomBtn = button({ label: t('play.zoomOut'), icon: 'zoom-out', cls: 'btn-round zoom-reset', onTap: () => animateView(FULL) });
  stage.append(panes[0].el, panes[1].el, zoomBtn);
  const bg = h('div', { class: 'play-bg', 'aria-hidden': 'true' });
  [[4, 12], [12, 88], [22, 6], [34, 94], [50, 4], [63, 92], [76, 8], [88, 90], [96, 22], [93, 70], [3, 55], [52, 96]].forEach(([x, y], i) =>
    bg.append(h('i', { class: 'twinkle', html: icon('sparkle'), style: { left: `${x}%`, top: `${y}%`, animationDelay: `${(i * 0.73) % 4.4}s` } })),
  );
  el.classList.toggle('challenge', challenge);
  el.append(bg, bar, stage);

  function makePane(i: 0 | 1): Pane {
    const changed = changedIn(round, i);
    const prefix = nextPrefix(i ? 'r' : 'l');
    const pic = svg(
      `<g class="scene">${sceneMarkup(level, changed, prefix)}</g><g class="fx">` +
        `<defs><linearGradient id="${prefix}-ring" x1="0" y1="0" x2="1" y2="1">` +
        `<stop offset="0" stop-color="#FF7EB6"/><stop offset=".33" stop-color="#FFC94D"/><stop offset=".66" stop-color="#5ED6A6"/><stop offset="1" stop-color="#8F6BF0"/>` +
        `</linearGradient><radialGradient id="${prefix}-glow"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".55" stop-color="#FFF3B0" stop-opacity=".45"/><stop offset="1" stop-color="#FFE07A" stop-opacity="0"/></radialGradient></defs></g>`,
      `0 0 ${SCENE_W} ${SCENE_H}`,
      'pic',
      { role: 'img', 'aria-label': i === 0 ? t('play.firstPic') : t('play.secondPic') },
    );
    const paneEl = h('div', { class: `pane pane-${i}` });
    paneEl.append(pic);
    const pane: Pane = { index: i, el: paneEl, svg: pic, fx: pic.querySelector('.fx') as SVGGElement, prefix, changed };
    bindPointers(pane);
    return pane;
  }

  /* ---------------------------------------------------------------- layout */
  function layout(): void {
    const W = stage.clientWidth;
    const H = stage.clientHeight - (parseFloat(getComputedStyle(stage).paddingBottom) || 0);
    if (!W || H <= 0) return;
    const gap = Math.round(clamp(Math.min(W, H) * 0.022, 8, 20));
    const side = Math.min((W - gap * 3) / 2, ((H - gap * 2) * 4) / 3);
    const stack = Math.min(W - gap * 2, (((H - gap * 3) / 2) * 4) / 3);
    const mode = store.settings.layout;
    const stacked = mode === 'stack' ? true : mode === 'side' ? false : stack > side * 1.04;
    const pw = Math.floor(stacked ? stack : side);
    stage.classList.toggle('stacked', stacked);
    stage.style.setProperty('--pw', `${pw}px`);
    stage.style.setProperty('--ph', `${Math.floor(pw * 0.75)}px`);
    stage.style.setProperty('--gap', `${gap}px`);
  }
  const ro = new ResizeObserver(layout);
  ro.observe(stage);

  /* ---------------------------------------------------------------- zoom & pan */
  function setView(v: View): void {
    const w = clamp(v.w, MIN_VIEW_W, SCENE_W);
    const hh = (w * SCENE_H) / SCENE_W;
    view = { x: clamp(v.x, 0, SCENE_W - w), y: clamp(v.y, 0, SCENE_H - hh), w, h: hh };
    const vb = `${view.x.toFixed(2)} ${view.y.toFixed(2)} ${view.w.toFixed(2)} ${view.h.toFixed(2)}`;
    for (const p of panes) p.svg.setAttribute('viewBox', vb);
    el.classList.toggle('zoomed', view.w < SCENE_W - 0.5);
  }

  let viewAnim = 0;
  function animateView(target: View): void {
    cancelAnimationFrame(viewAnim);
    const from = { ...view };
    const t0 = performance.now();
    const dur = reducedMotion() ? 1 : 280;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setView({ x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, w: from.w + (target.w - from.w) * e, h: 0 });
      if (k < 1) viewAnim = requestAnimationFrame(step);
    };
    viewAnim = requestAnimationFrame(step);
  }

  function zoomAt(pane: Pane, clientX: number, clientY: number, newW: number, base: View = view): void {
    const r = pane.svg.getBoundingClientRect();
    const fx = clamp((clientX - r.left) / r.width, 0, 1);
    const fy = clamp((clientY - r.top) / r.height, 0, 1);
    const sx = base.x + fx * base.w;
    const sy = base.y + fy * base.h;
    const w = clamp(newW, MIN_VIEW_W, SCENE_W);
    const hh = (w * SCENE_H) / SCENE_W;
    setView({ x: sx - fx * w, y: sy - fy * hh, w, h: hh });
  }

  /* ---------------------------------------------------------------- input */
  interface Ptr {
    x: number;
    y: number;
    sx: number;
    sy: number;
    t: number;
    type: string;
  }
  const ptrs = new Map<number, Ptr>();
  let mode: 'none' | 'tap' | 'pan' | 'pinch' = 'none';
  let panBase: { view: View; x: number; y: number } | null = null;
  let pinchBase: { dist: number; view: View; mx: number; my: number; pane: Pane } | null = null;

  function bindPointers(pane: Pane): void {
    const target = pane.el;
    target.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      try {
        target.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), type: e.pointerType });
      if (ptrs.size === 1) mode = 'tap';
      else if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        pinchBase = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, view: { ...view }, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, pane };
        mode = 'pinch';
      }
    });
    target.addEventListener('pointermove', (e) => {
      const p = ptrs.get(e.pointerId);
      if (!p) return;
      p.x = e.clientX;
      p.y = e.clientY;
      if (mode === 'tap') {
        if (Math.hypot(p.x - p.sx, p.y - p.sy) > 12) {
          if (view.w < SCENE_W - 0.5) {
            mode = 'pan';
            panBase = { view: { ...view }, x: p.x, y: p.y };
          } else mode = 'none';
        }
      } else if (mode === 'pan' && panBase) {
        const r = pane.svg.getBoundingClientRect();
        const k = view.w / r.width;
        setView({ ...panBase.view, x: panBase.view.x - (p.x - panBase.x) * k, y: panBase.view.y - (p.y - panBase.y) * k });
      } else if (mode === 'pinch' && pinchBase && ptrs.size >= 2) {
        const [a, b] = [...ptrs.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        // Zoom around the pinch centre, then follow the fingers as they move.
        zoomAt(pinchBase.pane, pinchBase.mx, pinchBase.my, pinchBase.view.w * (pinchBase.dist / dist), pinchBase.view);
        const r = pinchBase.pane.svg.getBoundingClientRect();
        const k = view.w / r.width;
        setView({ ...view, x: view.x - (mx - pinchBase.mx) * k, y: view.y - (my - pinchBase.my) * k });
      }
    });
    const end = (e: PointerEvent) => {
      const p = ptrs.get(e.pointerId);
      if (!p) return;
      ptrs.delete(e.pointerId);
      if (e.type === 'pointerup' && mode === 'tap' && performance.now() - p.t < 1000) handleTap(pane, e.clientX, e.clientY, p.type);
      if (ptrs.size === 0) {
        mode = 'none';
        panBase = null;
        pinchBase = null;
      } else if (mode === 'pinch') mode = 'none';
    };
    target.addEventListener('pointerup', end);
    target.addEventListener('pointercancel', end);
    target.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const factor = Math.exp(e.deltaY * (e.ctrlKey ? 0.012 : 0.0016));
        zoomAt(pane, e.clientX, e.clientY, view.w * factor);
      },
      { passive: false },
    );
    target.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  function toScene(pane: Pane, cx: number, cy: number): { p: Point; upp: number } {
    const r = pane.svg.getBoundingClientRect();
    const upp = view.w / (r.width || 1);
    return { p: [view.x + (cx - r.left) * upp, view.y + (cy - r.top) * upp], upp };
  }

  function handleTap(pane: Pane, cx: number, cy: number, pointerType: string): void {
    if (done || destroyed) return;
    const now = performance.now();
    if (now < calmUntil) return;
    const { p, upp } = toScene(pane, cx, cy);
    const slop = (pointerType === 'mouse' ? MOUSE_SLOP_PX : TOUCH_SLOP_PX) * upp;
    const unfound = round.diffs.filter((d) => !foundIds.has(d.id));
    const i = pickHit(unfound, p, slop);
    if (i >= 0) return discover(unfound[i], pane);
    // Tapping something already found is never a mistake.
    const foundList = round.diffs.filter((d) => foundIds.has(d.id));
    const onFound = pickHit(foundList, p, slop) >= 0;
    if (challenge && !onFound) {
      // An accidental double-tap on the same spot only costs one heart.
      const dup = lastMiss && now - lastMiss.at < MISS_DEBOUNCE_MS && Math.hypot(cx - lastMiss.x, cy - lastMiss.y) < MISS_DEBOUNCE_PX;
      lastMiss = { at: now, x: cx, y: cy };
      if (!dup) return strike(pane, p, upp);
    }
    miss(pane, p, upp, now);
  }

  /** Challenge mode: a wrong tap costs a heart; the last heart restarts the run with fresh differences. */
  function strike(pane: Pane, p: Point, upp: number): void {
    strikes++;
    const slot = hearts[strikes - 1];
    if (slot) {
      slot.className = 'strike-slot used';
      slot.innerHTML = strikeSvg(true);
      pulse(slot, 'strike-pop', 650);
    }
    updateHeartsLabel();
    sound.strike();
    buzz([60, 40, 90]);
    // Make it unmistakable: the whole screen shakes, flashes red, and a STRIKE stamp slams in.
    pulse(el, 'screen-shake', 520);
    const flash = h('div', { class: 'strike-flash', 'aria-hidden': 'true' });
    const stamp = h('div', { class: 'strike-stamp', 'aria-hidden': 'true' }, h('span', { class: 'stamp-x', html: strikeSvg(true) }), h('span', {}, t('ch.strike', { n: strikes })));
    el.append(flash, stamp);
    later(() => flash.remove(), 700);
    later(() => stamp.remove(), 1000);
    const s = 18 * upp;
    const outer = svgNode('g', { transform: `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`, class: 'strike-x' });
    outer.append(
      svgNode('path', { d: `M${-s} ${-s}L${s} ${s}M${s} ${-s}L${-s} ${s}`, stroke: '#fff', 'stroke-width': (11 * upp).toFixed(2), 'stroke-linecap': 'round', fill: 'none' }),
      svgNode('path', { d: `M${-s} ${-s}L${s} ${s}M${s} ${-s}L${-s} ${s}`, stroke: '#F25F8B', 'stroke-width': (6 * upp).toFixed(2), 'stroke-linecap': 'round', fill: 'none' }),
    );
    pane.fx.append(outer);
    later(() => outer.remove(), 700);
    if (strikes >= CHALLENGE.hearts) return outOfHearts();
    voice.say(quip(strikes === CHALLENGE.hearts - 1 ? 'big.strike2' : 'big.strike1'));
    saveCurrent();
  }

  function outOfHearts(): void {
    done = true;
    buddyBtn.classList.remove('nudge');
    // The next run starts over with a fresh mix of differences (not the same answers again).
    store.setCurrent(pid, { levelId: lid, play: Math.max(1, store.plays(pid, lid)) + round.play + 1, seed: newSeed(), found: [], strikes: 0 });
    later(() => {
      sound.outOfHearts();
      voice.say(quip('big.out'));
      const retry = button({ label: t('ch.tryAgain'), icon: 'replay', text: t('ch.tryAgain'), cls: 'btn-primary btn-big', onTap: () => go({ name: 'play', pid, lid }) });
      const card = h(
        'div',
        { class: 'out-card' },
        svg(buddy.draw('surprised'), '0 0 200 200', 'out-buddy'),
        h('h2', {}, t('ch.outTitle')),
        h('div', { class: 'out-hearts', html: strikeSvg(true).repeat(CHALLENGE.hearts) }),
        h('p', {}, t('ch.outText')),
        h('div', { class: 'reward-actions' }, button({ label: t('nav.backMap'), icon: 'map', cls: 'btn-round', onTap: () => go({ name: 'map', pid, wid: world.id }) }), retry),
      );
      el.append(h('div', { class: 'out-of-hearts', role: 'dialog', 'aria-label': t('ch.outTitle') }, card));
      later(() => retry.focus(), 400);
    }, 650);
  }

  /** Wrong taps: just a tiny neutral ripple. A burst of random tapping quietly pauses taps for a moment. */
  function miss(pane: Pane, p: Point, upp: number, now: number): void {
    misses.push(now);
    while (misses.length && now - misses[0] > 1800) misses.shift();
    if (misses.length >= 5) {
      calmUntil = now + 1300;
      misses.length = 0;
      return;
    }
    const outer = svgNode('g', { transform: `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})` });
    const ring = svgNode('circle', { r: (16 * upp).toFixed(2), class: 'ripple', fill: 'none', stroke: '#fff', 'stroke-width': (3 * upp).toFixed(2) });
    outer.append(ring);
    pane.fx.append(outer);
    later(() => outer.remove(), 520);
  }

  /* ---------------------------------------------------------------- discovery */
  function discover(d: Difference, tapped: Pane | null): void {
    foundIds.add(d.id);
    const k = foundIds.size - 1;
    const animate = tapped !== null;
    for (const p of panes) drawMarker(p, d, animate);
    const slot = slots[k];
    slot.classList.add('filled');
    if (animate) pulse(slot, 'pop', 700);
    progressEl.setAttribute('aria-label', t('play.found', { n: foundIds.size, total: round.diffs.length }));
    if (animate && tapped) {
      sound.found(k);
      buzz(14);
      cheer();
      showLearn(d, tapped);
      if (d.count) void countUp(d);
      lastFindAt = performance.now();
      buddyBtn.classList.remove('nudge');
      saveCurrent();
    }
    if (foundIds.size === round.diffs.length) void finish(animate);
  }

  function unitsPerPx(p: Pane): number {
    const w = p.svg.getBoundingClientRect().width;
    return w ? view.w / w : SCENE_W / 400;
  }

  function drawMarker(p: Pane, d: Difference, animate: boolean): void {
    const ring = shapeRing(d.hit);
    const upp = unitsPerPx(p);
    const rx = Math.max(ring.rx, 24 * upp) + 3;
    const ry = Math.max(ring.ry, 24 * upp) + 3;
    const g = svgNode('g', { class: animate ? 'mark pop' : 'mark', transform: `translate(${ring.cx} ${ring.cy})` });
    const inner = svgNode('g', { class: 'mark-inner' });
    if (animate) inner.append(svgNode('ellipse', { rx: rx * 1.3, ry: ry * 1.3, fill: `url(#${p.prefix}-glow)`, class: 'mark-glow' }));
    inner.append(
      svgNode('ellipse', { rx, ry, fill: 'none', stroke: '#fff', 'stroke-width': 10, 'vector-effect': 'non-scaling-stroke', opacity: 0.95 }),
      svgNode('ellipse', { rx, ry, fill: 'none', stroke: `url(#${p.prefix}-ring)`, 'stroke-width': 5.5, 'vector-effect': 'non-scaling-stroke', class: 'mark-ring', pathLength: 100 }),
    );
    g.append(inner);
    if (animate && !reducedMotion()) {
      const dist = Math.max(rx, ry) + 26 * upp;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const s = (i % 2 ? 7 : 11) * upp;
        const spark = svgNode('path', {
          d: `M0 ${-s}Q${s * 0.2} ${-s * 0.2} ${s} 0Q${s * 0.2} ${s * 0.2} 0 ${s}Q${-s * 0.2} ${s * 0.2} ${-s} 0Q${-s * 0.2} ${-s * 0.2} 0 ${-s}Z`,
          fill: ['#FFD66B', '#FF8FB8', '#8CD9FF', '#B79BFF'][i % 4],
          class: 'spark',
          style: `--dx:${(Math.cos(a) * dist).toFixed(1)}px;--dy:${(Math.sin(a) * dist).toFixed(1)}px`,
        });
        g.append(spark);
        later(() => spark.remove(), 900);
      }
    }
    p.fx.append(g);
  }

  function showLearn(d: Difference, pane: Pane): void {
    // Level captions are English for now, so they keep an English voice.
    if (isBig()) {
      // Big kids get a quick quip (the caption bubble still shows what changed).
      const left = round.diffs.length - foundIds.size;
      voice.say(quip(left === 1 ? 'big.last' : 'big.found'));
    } else voice.say(d.say ?? d.label, { lang: 'en' });
    bubble?.remove();
    const ring = shapeRing(d.hit);
    const r = pane.svg.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    const k = r.width / view.w;
    const cx = r.left - sr.left + (ring.cx - view.x) * k;
    const top = r.top - sr.top + (ring.cy - ring.ry - view.y) * k;
    const bottom = r.top - sr.top + (ring.cy + ring.ry - view.y) * k;
    const b = h('div', { class: 'learn' }, d.label);
    stage.append(b);
    const bw = b.offsetWidth;
    const bh = b.offsetHeight;
    const left = clamp(cx - bw / 2, 6, sr.width - bw - 6);
    let y = top - bh - 12;
    if (y < 4) y = Math.min(bottom + 12, sr.height - bh - 4);
    b.style.left = `${left}px`;
    b.style.top = `${y}px`;
    b.style.setProperty('--tail', `${clamp(cx - left, 18, bw - 18)}px`);
    bubble = b;
    later(() => b.classList.add('out'), 2600);
    later(() => b.remove(), 3000);
  }

  async function countUp(d: Difference): Promise<void> {
    if (!d.count) return;
    const counts = panes.map((p) => (p.changed.has(d.id) ? d.count!.b : d.count!.a));
    const total = Math.max(...counts.map((c) => c.length));
    const badges: SVGGElement[] = [];
    for (let k = 0; k < total; k++) {
      await wait(k === 0 ? 450 : 430);
      if (destroyed) return;
      sound.count(k);
      panes.forEach((p, i) => {
        const pt = counts[i][k];
        if (!pt) return;
        const upp = unitsPerPx(p);
        const g = svgNode('g', { transform: `translate(${pt[0]} ${pt[1]})` });
        const inner = svgNode('g', { class: 'count-badge' });
        inner.append(
          svgNode('circle', { r: 15 * upp, fill: '#fff', stroke: world.theme.accent, 'stroke-width': 3.5 * upp }),
          Object.assign(svgNode('text', { y: 6.2 * upp, 'text-anchor': 'middle', 'font-size': 18 * upp, 'font-weight': 700, fill: world.theme.deep }), { textContent: String(k + 1) }),
        );
        g.append(inner);
        p.fx.append(g);
        badges.push(g);
      });
    }
    await wait(2200);
    badges.forEach((b) => b.classList.add('fade'));
    await wait(450);
    badges.forEach((b) => b.remove());
  }

  /* ---------------------------------------------------------------- buddy */
  function cheer(): void {
    buddyBtn.classList.add('joy');
    pulse(buddyBtn, 'hop', 700);
    later(() => buddyBtn.classList.remove('joy'), 1300);
  }

  buddyBtn.addEventListener('click', () => {
    sound.tap();
    pulse(buddyBtn, 'hop', 700);
    if (done) return;
    const now = performance.now();
    if (now - lastHintAt < 3000) return;
    const target = round.diffs.find((d) => !foundIds.has(d.id));
    if (!target) return;
    if (hintsLeft <= 0) {
      lastHintAt = now;
      voice.say(quip('big.noHint'));
      return;
    }
    hintsLeft--;
    if (hintCount) {
      hintCount.textContent = String(hintsLeft);
      buddyBtn.classList.toggle('no-hints', hintsLeft <= 0);
    }
    lastHintAt = now;
    buddyBtn.classList.remove('nudge');
    sound.hint();
    voice.say(isBig() ? quip('big.hint') : t(choose(['play.hint1', 'play.hint2', 'play.hint3', 'play.hint4'])));
    // A soft glow around the area (not the exact spot) in both pictures.
    const ring = shapeRing(target.hit);
    const R = clamp(Math.max(ring.rx, ring.ry) * 2 + 30, 95, 165);
    const ang = Math.random() * Math.PI * 2;
    const off = Math.max(ring.rx, ring.ry) * 0.45;
    const cx = clamp(ring.cx + Math.cos(ang) * off, R * 0.6, SCENE_W - R * 0.6);
    const cy = clamp(ring.cy + Math.sin(ang) * off, R * 0.6, SCENE_H - R * 0.6);
    for (const p of panes) {
      const g = svgNode('g', { transform: `translate(${cx.toFixed(1)} ${cy.toFixed(1)})` });
      const inner = svgNode('g', { class: 'hint-glow' });
      inner.append(
        svgNode('circle', { r: R, fill: `url(#${p.prefix}-glow)` }),
        svgNode('circle', { r: R * 0.92, fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-dasharray': '2 14', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke', class: 'hint-dots' }),
      );
      g.append(inner);
      p.fx.prepend(g);
      later(() => g.remove(), 3400);
    }
  });

  const nudgeTimer = window.setInterval(() => {
    if (done || destroyed || challenge) return;
    const now = performance.now();
    if (now - lastFindAt > NUDGE_AFTER_MS && now - lastHintAt > NUDGE_AFTER_MS) buddyBtn.classList.add('nudge');
  }, 2000);

  /* ---------------------------------------------------------------- finish */
  async function finish(animate: boolean): Promise<void> {
    done = true;
    buddyBtn.classList.remove('nudge');
    const stars = challenge ? Math.max(1, CHALLENGE.hearts - strikes) : undefined;
    const newSticker = store.completeLevel(pid, lid, level.sticker.id, stars);
    const worldDone = world.levels.every((l) => store.isDone(pid, l.id));
    const newBadge = worldDone ? store.award(pid, world.badge.id) : false;
    await wait(animate ? 1100 : 250);
    if (destroyed) return;
    el.classList.add('complete');
    buddyBtn.classList.add('joy');
    sound.fanfare();
    stopCelebrate = celebrate({
      host: el,
      world,
      level,
      index,
      profile,
      buddy,
      newSticker,
      stars,
      badge: newBadge ? world.badge : null,
      onNext: () => {
        const next = world.levels[index + 1];
        if (next) go({ name: 'play', pid, lid: next.id });
        else go({ name: 'map', pid, wid: world.id });
      },
      onMap: () => go({ name: 'map', pid, wid: world.id }),
      onReplay: () => go({ name: 'play', pid, lid }),
    });
  }

  /* ---------------------------------------------------------------- intro */
  function intro(): void {
    const n = round.diffs.length;
    if (resumeIds.length) {
      for (const id of resumeIds) {
        const d = round.diffs.find((x) => x.id === id);
        if (d) discover(d, null);
      }
      if (!done) voice.say(line('play.welcomeBack', 'big.back', { n: n - foundIds.size }));
      return;
    }
    slots.forEach((s, i) => later(() => pulse(s, 'appear', 600), 120 * i));
    if (firstEver) {
      const tip = h(
        'div',
        { class: 'first-tip', role: 'note' },
        h('div', { class: 'first-tip-card' }, svg(buddy.draw('joy'), '0 0 200 200', 'first-tip-buddy'), h('p', {}, t('play.tipFind')), h('p', { class: 'small' }, t('play.tipTap'))),
      );
      el.append(tip);
      const close = () => {
        tip.classList.add('out');
        later(() => tip.remove(), 400);
      };
      tip.addEventListener('pointerdown', close, { once: true });
      later(close, 4200);
      voice.say(challenge ? (isBig() ? quip('big.intro', { n }) : t('ch.intro', { n })) : t('play.intro', { name: profile.name, n }));
    } else if (challenge) {
      hearts.forEach((hEl, i) => later(() => pulse(hEl, 'appear', 600), 140 * i + 300));
      voice.say(isBig() ? quip('big.intro', { n }) : t('ch.intro', { n }));
    } else voice.say(t(choose(['play.find1', 'play.find2', 'play.find3']), { n }));
  }

  // Dev-only hook for automated play-tests (stripped from production builds).
  if (import.meta.env.DEV) {
    (window as unknown as { __lw?: unknown }).__lw = {
      level: level.id,
      diffs: round.diffs.map((d) => ({ id: d.id, ring: shapeRing(d.hit) })),
      flips: Object.fromEntries(round.flips),
      view: () => ({ ...view }),
      found: () => [...foundIds],
      strikes: () => strikes,
      challenge,
    };
  }

  return {
    el,
    music: world.music,
    enter() {
      layout();
      setView(FULL);
      sound.duck(0.55);
      intro();
    },
    destroy() {
      destroyed = true;
      ro.disconnect();
      cancelAnimationFrame(viewAnim);
      clearInterval(nudgeTimer);
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
      stopCelebrate?.();
      voice.stop();
      sound.duck(1);
    },
  };
}
