/** End-of-level celebration: confetti, a cheering buddy, and the sticker reward. */
import type { Level, Sticker, World } from '../core/types.ts';
import type { Buddy } from '../identity/buddies.ts';
import type { Profile } from '../core/storage.ts';
import { sound } from '../core/audio.ts';
import { voice } from '../core/voice.ts';
import { button, h, svg } from '../ui/dom.ts';
import { confetti } from '../ui/confetti.ts';
import { stickerMarkup } from '../ui/sticker.ts';
import { icon } from '../identity/icons.ts';
import { addStrings, t } from '../core/i18n.ts';
import { isBig, quip } from '../core/persona.ts';

addStrings({
  en: {
    'cel.label': 'Level complete',
    'cel.nextLevel': 'Next level',
    'cel.again': 'Play this picture again',
    'cel.hooray': 'Hooray, {name}! You found them all!',
    'cel.gotSticker': 'You got the {sticker} sticker!',
    'cel.worldDone': '{world} complete!',
    'cel.badgeSay': 'Wow! You finished {world}! Here is your special badge!',
    'cel.stars3': 'Perfect! Three stars!',
    'cel.stars2': 'Great spotting! Two stars!',
    'cel.stars1': 'You made it! One star!',
    'cel.starsLabel': '{n} of 3 stars',
  },
  es: {
    'cel.label': 'Nivel completado',
    'cel.nextLevel': 'Siguiente nivel',
    'cel.again': 'Jugar este dibujo otra vez',
    'cel.hooray': '¡Bravo, {name}! ¡Las encontraste todas!',
    'cel.gotSticker': '¡Ganaste la pegatina {sticker}!',
    'cel.worldDone': '¡{world} completado!',
    'cel.badgeSay': '¡Guau! ¡Terminaste {world}! ¡Aquí tienes tu medalla especial!',
    'cel.stars3': '¡Perfecto! ¡Tres estrellas!',
    'cel.stars2': '¡Muy bien visto! ¡Dos estrellas!',
    'cel.stars1': '¡Lo lograste! ¡Una estrella!',
    'cel.starsLabel': '{n} de 3 estrellas',
  },
});

export interface CelebrateOpts {
  host: HTMLElement;
  world: World;
  level: Level;
  index: number;
  profile: Profile;
  buddy: Buddy;
  newSticker: boolean;
  /** Challenge mode score (1–3). */
  stars?: number;
  badge: Sticker | null;
  onNext(): void;
  onMap(): void;
  onReplay(): void;
}

const RAYS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  const b = a + Math.PI / 12;
  return `<path d="M100 100L${100 + Math.cos(a) * 140} ${100 + Math.sin(a) * 140}L${100 + Math.cos(b) * 140} ${100 + Math.sin(b) * 140}Z"/>`;
}).join('');

export function celebrate(o: CelebrateOpts): () => void {
  const timers: number[] = [];
  const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
  const isLast = o.index >= o.world.levels.length - 1;

  const overlay = h('div', { class: 'celebrate', role: 'dialog', 'aria-label': t('cel.label') });
  const stopConfetti = confetti(overlay);

  const cheerBuddy = svg(o.buddy.draw('joy'), '0 0 200 200', 'cheer-buddy');
  const headline = h('h2', { class: 'reward-title' }, o.newSticker ? t('cel.newSticker') : t('cel.great2'));
  const starRow = o.stars ? h('div', { class: 'reward-stars', role: 'img', 'aria-label': t('cel.starsLabel', { n: o.stars }) }) : null;
  const starEls = starRow ? [0, 1, 2].map(() => starRow.appendChild(h('span', { class: 'rstar', html: icon('star') }))) : [];
  const stickerWrap = h(
    'div',
    { class: 'reward-sticker' },
    svg(RAYS, '0 0 200 200', 'rays'),
    svg(stickerMarkup(o.level.sticker, o.world.theme.sky[0]), '0 0 200 200', 'sticker-art'),
  );
  const name = h('p', { class: 'reward-name' }, o.level.sticker.name);
  const badgeRow = h('div', { class: 'reward-badge' });

  const next = button({
    label: isLast ? t('nav.backMap') : t('cel.nextLevel'),
    icon: isLast ? 'map' : 'play',
    text: isLast ? t('cel.map') : t('cel.next'),
    cls: 'btn-primary btn-big',
    onTap: () => o.onNext(),
  });
  const actions = h(
    'div',
    { class: 'reward-actions' },
    isLast ? null : button({ label: t('nav.backMap'), icon: 'map', cls: 'btn-round', onTap: () => o.onMap() }),
    next,
    button({ label: t('cel.again'), icon: 'replay', cls: 'btn-round', onTap: () => o.onReplay() }),
  );

  const card = h('div', { class: 'reward-card' }, cheerBuddy, headline, starRow, stickerWrap, name, badgeRow, actions);
  overlay.append(card);
  o.host.append(overlay);

  requestAnimationFrame(() => overlay.classList.add('show'));
  const cheer = o.stars ? (isBig() ? quip(`big.win${o.stars}`) : `${t('cel.hooray', { name: o.profile.name })} ${t(`cel.stars${o.stars}`)}`) : t('cel.hooray', { name: o.profile.name });
  voice.say(o.newSticker ? `${cheer} ${t('cel.gotSticker', { sticker: o.level.sticker.name })}` : cheer);
  starEls.forEach((st, i) =>
    later(() => {
      if (i >= (o.stars ?? 0)) return st.classList.add('dim');
      st.classList.add('on');
      sound.count(i + 2);
    }, 350 + i * 260),
  );
  later(() => {
    sound.reward();
    stickerWrap.classList.add('in');
  }, 550);

  if (o.badge) {
    const badge = o.badge;
    later(() => {
      badgeRow.append(
        svg(stickerMarkup(badge, o.world.theme.sky[1]), '0 0 200 200', 'badge-art'),
        h('div', {}, h('strong', {}, t('cel.worldDone', { world: o.world.name })), h('span', {}, badge.name)),
      );
      badgeRow.classList.add('in');
      sound.reward();
      voice.say(t('cel.badgeSay', { world: o.world.name }), { interrupt: false });
      confetti(overlay, 2400);
    }, 2300);
  }

  return () => {
    timers.forEach((t) => clearTimeout(t));
    stopConfetti();
  };
}
