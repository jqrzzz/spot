/** Language picker: one tappable flag per language (current one highlighted). */
import { LANGS, getLang, setLang, t, type Lang } from '../core/i18n.ts';
import { store } from '../core/storage.ts';
import { sound } from '../core/audio.ts';
import { voice } from '../core/voice.ts';
import { h, pulse, svg } from './dom.ts';

export function langPicker(onChange: (l: Lang) => void, cls = ''): HTMLElement {
  const wrap = h('div', { class: `lang-pick ${cls}`.trim(), role: 'radiogroup', 'aria-label': t('home.language') });
  for (const l of LANGS) {
    const on = l.id === getLang();
    const b = h('button', { type: 'button', class: `lang-flag ${on ? 'on' : ''}`, role: 'radio', 'aria-checked': String(on), 'aria-label': l.name, title: l.name });
    b.append(svg(l.flag, '0 0 60 40', 'flag-svg', { 'aria-hidden': 'true' }));
    b.addEventListener('click', () => {
      sound.tap();
      pulse(b, 'squish', 420);
      if (l.id === getLang()) return;
      store.setSetting('lang', l.id);
      setLang(l.id);
      voice.say(t('lang.changed'));
      onChange(l.id);
    });
    wrap.append(b);
  }
  return wrap;
}
