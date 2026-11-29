/** Title screen + "Who's playing?" */
import { store } from '../core/storage.ts';
import { sound } from '../core/audio.ts';
import { voice } from '../core/voice.ts';
import { getBuddy } from '../identity/buddies.ts';
import { icon } from '../identity/icons.ts';
import { logo, titleArt } from '../identity/logo.ts';
import { button, h, pulse, svg } from '../ui/dom.ts';
import { go, type Screen } from '../ui/router.ts';
import { openSettings } from './settings.ts';
import { holly } from '../worlds/jingle-bell/props.ts';
import { t } from '../core/i18n.ts';
import { langPicker } from '../ui/flags.ts';
import { line, personaOf, setPersona } from '../core/persona.ts';

/** December 1 – January 6 (Twelfth Night), on this device's calendar. */
export function isChristmasSeason(d = new Date()): boolean {
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
}

/** Gentle falling snow behind the home screen (fixed layout, no randomness). */
function seasonSnow(): HTMLElement {
  const wrap = h('div', { class: 'season-snow', 'aria-hidden': 'true' });
  for (let i = 0; i < 26; i++) {
    const left = (i * 37 + 11) % 100;
    wrap.append(h('i', { '--s': `${7 + (i % 4) * 3}px`, '--d': `${10 + ((i * 7) % 9)}s`, '--x': `${((i % 5) - 2) * 14}px`, style: { left: `${left}%`, animationDelay: `${-((i * 1.9) % 14)}s` } }));
  }
  return wrap;
}

export function homeScreen(): Screen {
  const el = h('div', { class: 'screen home' });
  const bg = h('div', { class: 'bg-art' });
  bg.append(svg(titleArt(), '0 0 1200 800', 'bg-svg', { preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' }));

  const gear = button({
    label: t('home.settings'),
    icon: 'gear',
    cls: 'btn-round btn-soft corner-tr',
    onTap: () => openSettings(() => go({ name: 'home' }, { replace: true })),
  });

  const cards = h('div', { class: 'profiles' });
  let leaving = false;
  for (const p of store.profiles) {
    const b = getBuddy(p.buddy);
    const stickers = store.progress(p.id).stickers.length;
    const happy = svg(b.draw('happy'), '0 0 200 200', 'mood mood-happy');
    const joy = svg(b.draw('joy'), '0 0 200 200', 'mood mood-joy');
    const festive = p.buddy === 'holly';
    const card = h(
      'button',
      { type: 'button', class: festive ? 'profile-card festive' : 'profile-card', '--tint': b.soft, '--tint-deep': b.color, 'aria-label': t('home.playAs', { name: p.name }) },
      h('span', { class: 'profile-buddy' }, happy, joy),
      h('span', { class: 'profile-name' }, p.name),
      stickers ? h('span', { class: 'profile-stickers', html: `${icon('star')}<b>${stickers}</b>` }) : null,
      festive ? svg(holly(50, 50, 1.6), '0 0 100 100', 'profile-holly', { 'aria-hidden': 'true' }) : null,
    );
    card.addEventListener('click', () => {
      if (leaving) return;
      leaving = true;
      sound.tap();
      card.classList.add('chosen');
      pulse(card, 'squish', 420);
      setPersona(personaOf(p));
      voice.say(line('home.hi', 'big.hi', { name: p.name }));
      window.setTimeout(() => go({ name: 'globe', pid: p.id }), 650);
    });
    cards.append(card);
  }

  el.append(bg);
  if (isChristmasSeason()) el.append(seasonSnow());
  el.append(
    langPicker(() => go({ name: 'home' }, { replace: true }), 'corner-tl'),
    gear,
    h(
      'main',
      { class: 'home-center' },
      h(
        'div',
        { class: 'brand' },
        h('h1', { class: 'logo-wrap', 'aria-label': 'Little Wonder' }, svg(logo(), '0 0 600 260', 'logo', { 'aria-hidden': 'true' })),
        h('p', { class: 'tagline' }, t('app.tagline')),
      ),
      h('div', { class: 'chooser' }, h('h2', { class: 'who' }, t('home.who')), cards),
    ),
  );
  return { el, music: 'home' };
}
