/** Choose a world. */
import { store } from '../core/storage.ts';
import { sound } from '../core/audio.ts';
import { voice } from '../core/voice.ts';
import { getBuddy } from '../identity/buddies.ts';
import { icon } from '../identity/icons.ts';
import { WORLDS } from '../worlds/registry.ts';
import { button, h, pulse, svg } from '../ui/dom.ts';
import { stickerMarkup } from '../ui/sticker.ts';
import { namespaceIds, nextPrefix } from '../core/scene.ts';
import { go, type Screen } from '../ui/router.ts';
import { t } from '../core/i18n.ts';
import { findRegion, regionName } from '../atlas/regions.ts';

export function playerChip(pid: string): HTMLElement {
  const p = store.profile(pid)!;
  const b = getBuddy(p.buddy);
  return h('div', { class: 'player-chip', '--tint': b.soft }, svg(b.draw('happy'), '0 0 200 200', 'chip-buddy'), h('span', {}, p.name));
}

/** Worlds to choose from: those in one travel region, or every world when no region is given. */
export function worldsScreen(pid: string, rid?: string): Screen {
  const region = rid ? findRegion(rid) : undefined;
  const worlds = region ? WORLDS.filter((w) => region.worlds.includes(w.id)) : WORLDS;
  const el = h('div', { class: 'screen worlds' });
  const top = h(
    'header',
    { class: 'topbar' },
    button({ label: t('nav.globe'), icon: 'back', cls: 'btn-round', onTap: () => go({ name: 'globe', pid }) }),
    playerChip(pid),
    button({ label: t('nav.stickers'), icon: 'book', cls: 'btn-round', onTap: () => go({ name: 'stickers', pid }) }),
  );

  // One row for a region's few worlds (a lone world is centred); the all-worlds page wraps into rows of four and scrolls.
  const list = h('div', { class: worlds.length > 4 ? 'world-list many' : worlds.length === 1 ? 'world-list single' : 'world-list', '--worlds': String(Math.max(2, Math.min(4, worlds.length))) });
  worlds.forEach((w, i) => {
    const total = w.levels.length;
    const done = w.levels.filter((l) => store.isDone(pid, l.id)).length;
    const dots = h('span', { class: 'world-dots', 'aria-label': t('worlds.done', { done, total }) });
    for (let k = 0; k < total; k++) dots.append(h('i', { class: k < done ? 'on' : '', html: icon('star') }));
    const hasBadge = store.hasSticker(pid, w.badge.id);
    const card = h(
      'button',
      { type: 'button', class: 'world-card', '--accent': w.theme.accent, '--sky1': w.theme.sky[0], '--sky2': w.theme.sky[1], '--deep': w.theme.deep, style: { animationDelay: `${i * 90}ms` }, 'aria-label': `${w.name}. ${t('worlds.done', { done, total })}.` },
      h('span', { class: 'world-cover' }, svg(namespaceIds(w.cover(), nextPrefix('c')), '0 0 800 600', 'cover-svg', { preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' })),
      h('span', { class: 'world-info' }, h('span', { class: 'world-name' }, w.name), h('span', { class: 'world-tag' }, w.tagline), dots),
      hasBadge ? h('span', { class: 'world-badge' }, svg(stickerMarkup(w.badge, w.theme.sky[0]), '0 0 200 200')) : null,
    );
    card.addEventListener('click', () => {
      if (!total) return;
      sound.tap();
      pulse(card, 'squish', 420);
      voice.say(w.name);
      window.setTimeout(() => go({ name: 'map', pid, wid: w.id }), 280);
    });
    list.append(card);
  });

  const title = region ? regionName(region) : t('worlds.title');
  el.append(h('div', { class: 'soft-bg' }), top, h('h1', { class: 'screen-title' }, title), list);
  return { el, music: 'home', enter: () => region && voice.say(t('region.worlds', { region: regionName(region) })) };
}
