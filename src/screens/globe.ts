/**
 * Travel the world: choose a region on the globe.
 * (Simple placeholder list; the full spinning globe replaces this.)
 */
import { sound } from '../core/audio.ts';
import { voice } from '../core/voice.ts';
import { store } from '../core/storage.ts';
import { t } from '../core/i18n.ts';
import { REGIONS, regionName } from '../atlas/regions.ts';
import { button, h } from '../ui/dom.ts';
import { go, type Screen } from '../ui/router.ts';
import { playerChip } from './worlds.ts';

export function globeScreen(pid: string): Screen {
  const el = h('div', { class: 'screen worlds globe' });
  const top = h(
    'header',
    { class: 'topbar' },
    button({ label: t('nav.changePlayer'), icon: 'home', cls: 'btn-round', onTap: () => go({ name: 'home' }) }),
    playerChip(pid),
    button({ label: t('nav.stickers'), icon: 'book', cls: 'btn-round', onTap: () => go({ name: 'stickers', pid }) }),
  );
  const list = h('div', { class: 'world-list' });
  for (const r of REGIONS) {
    const b = button({
      label: regionName(r),
      text: regionName(r) + (r.worlds.length ? '' : ` · ${t('globe.comingSoon')}`),
      cls: 'btn-pill',
      onTap: () => {
        if (!r.worlds.length) return voice.say(t('globe.soonSay', { region: regionName(r) }));
        sound.whoosh();
        store.setLocation(pid, r.id);
        go({ name: 'region', pid, rid: r.id });
      },
    });
    list.append(b);
  }
  el.append(h('div', { class: 'soft-bg' }), top, h('h1', { class: 'screen-title' }, t('globe.title')), list);
  return { el, music: 'home' };
}
