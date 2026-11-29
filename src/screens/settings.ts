/** Grown-ups panel: sound/music/voice switches and player management. */
import { store, type Settings } from '../core/storage.ts';
import { sound } from '../core/audio.ts';
import { voice } from '../core/voice.ts';
import { BUDDIES, getBuddy } from '../identity/buddies.ts';
import type { IconName } from '../identity/icons.ts';
import { button, h, svg } from '../ui/dom.ts';
import { addStrings, setLang, t } from '../core/i18n.ts';
import { langPicker } from '../ui/flags.ts';

addStrings({
  en: { 'settings.challenge': 'Big-kid mode (10+)', 'settings.challengeHint': '3 strikes and you’re out, 1 extra difference, star scores, cooler sounds and a witty voice.' },
  es: { 'settings.challenge': 'Modo mayores (10+)', 'settings.challengeHint': '3 strikes y fuera, 1 diferencia más, estrellas, sonidos más modernos y una voz con chispa.' },
});

export function applySettings(): void {
  const s = store.settings;
  sound.setSfx(s.sfx);
  sound.setMusic(s.music);
  voice.enabled = s.voice;
  setLang(s.lang);
}

export function openSettings(onClose: () => void): void {
  const overlay = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('settings.title') });
  const card = h('div', { class: 'modal-card' });
  overlay.append(card);

  const close = () => {
    overlay.classList.add('out');
    window.setTimeout(() => overlay.remove(), 250);
    onClose();
  };
  overlay.addEventListener('click', (e) => e.target === overlay && close());

  const toggle = (key: keyof Settings, label: string, on: IconName, off: IconName) => {
    const b = button({
      label,
      icon: store.settings[key] ? on : off,
      text: label,
      cls: `toggle ${store.settings[key] ? 'on' : ''}`,
      onTap: () => {
        store.setSetting(key, !store.settings[key]);
        applySettings();
        render();
      },
    });
    b.setAttribute('aria-pressed', String(store.settings[key]));
    return b;
  };

  function render(): void {
    card.replaceChildren(
      h(
        'div',
        { class: 'modal-head' },
        h('h2', {}, t('settings.title')),
        button({ label: t('settings.close'), icon: 'close', cls: 'btn-round btn-small', onTap: close }),
      ),
      h('div', { class: 'toggles' }, toggle('sfx', t('settings.sounds'), 'sound', 'sound-off'), toggle('music', t('settings.music'), 'music', 'music-off'), toggle('voice', t('settings.voice'), 'voice', 'voice-off')),
      h('h3', {}, t('settings.language')),
      langPicker(() => render()),
      h('h3', {}, t('settings.players')),
      ...store.profiles.map((p) => playerRow(p.id)),
      button({
        label: t('settings.addPlayer'),
        icon: 'plus',
        text: t('settings.addPlayer'),
        cls: 'btn-pill',
        onTap: () => {
          const used = new Set(store.profiles.map((x) => x.buddy));
          const free = BUDDIES.find((b) => !used.has(b.id)) ?? BUDDIES[0];
          store.addProfile(t('settings.friend'), free.id);
          render();
          const inputs = card.querySelectorAll<HTMLInputElement>('input.name-input');
          inputs[inputs.length - 1]?.select();
        },
      }),
      h('p', { class: 'fine' }, t('settings.fine')),
    );
  }

  function playerRow(id: string): HTMLElement {
    const p = store.profile(id)!;
    const input = h('input', { class: 'name-input', value: p.name, maxlength: 24, 'aria-label': t('settings.playerName'), autocomplete: 'off', spellcheck: 'false' });
    input.addEventListener('change', () => {
      store.updateProfile(id, { name: input.value });
      input.value = store.profile(id)!.name;
    });
    const buddies = h('div', { class: 'buddy-pick', role: 'radiogroup', 'aria-label': t('settings.buddy') });
    for (const b of BUDDIES) {
      const opt = h('button', { type: 'button', class: `buddy-opt ${p.buddy === b.id ? 'on' : ''}`, role: 'radio', 'aria-checked': String(p.buddy === b.id), 'aria-label': `${b.name} the ${b.kind}`, '--tint': b.soft });
      opt.append(svg(b.draw('happy'), '0 0 200 200'));
      opt.addEventListener('click', () => {
        sound.tap();
        store.updateProfile(id, { buddy: b.id });
        render();
      });
      buddies.append(opt);
    }
    let armed: 'reset' | 'remove' | null = null;
    const reset = button({
      label: t('settings.reset'),
      text: t('settings.reset'),
      cls: 'btn-pill btn-quiet',
      onTap: () => {
        if (armed !== 'reset') {
          armed = 'reset';
          reset.querySelector('.btn-text')!.textContent = t('settings.resetConfirm');
          return;
        }
        store.resetProgress(id);
        render();
      },
    });
    const remove =
      store.profiles.length > 1
        ? button({
            label: t('settings.remove'),
            text: t('settings.remove'),
            cls: 'btn-pill btn-quiet',
            onTap: () => {
              if (armed !== 'remove') {
                armed = 'remove';
                remove!.querySelector('.btn-text')!.textContent = t('settings.removeConfirm');
                return;
              }
              store.removeProfile(id);
              render();
            },
          })
        : null;
    const on = !!p.challenge;
    const challengeBtn = button({
      label: t('settings.challenge'),
      icon: 'star',
      text: t('settings.challenge'),
      cls: `toggle ${on ? 'on' : ''}`,
      onTap: () => {
        store.updateProfile(id, { challenge: !on });
        render();
      },
    });
    challengeBtn.setAttribute('aria-pressed', String(on));
    const b = getBuddy(p.buddy);
    return h(
      'div',
      { class: 'player-row', '--tint': b.soft },
      h('div', { class: 'player-row-top' }, svg(b.draw('happy'), '0 0 200 200', 'row-buddy'), input),
      buddies,
      h('div', { class: 'challenge-toggle' }, challengeBtn, h('span', { class: 'hint' }, t('settings.challengeHint'))),
      h('div', { class: 'player-row-actions' }, reset, remove),
    );
  }

  render();
  document.body.append(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
}
