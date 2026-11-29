import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LANGS, addStrings, setLang, t, tn } from '../src/core/i18n.ts';

test('every English UI string has a Spanish translation', async () => {
  // Load every module that registers strings (pure data, no DOM).
  await import('../src/atlas/regions.ts');
  await import('../src/core/persona.ts');
  const mod = await import('../src/core/i18n.ts');
  const en = Object.keys((mod as unknown as { __dicts?: Record<string, Record<string, string>> }).__dicts?.en ?? {});
  assert.ok(en.length > 50);
  const es = (mod as unknown as { __dicts: Record<string, Record<string, string>> }).__dicts.es;
  const missing = en.filter((k) => !(k in es));
  assert.deepEqual(missing, []);
});

test('t() fills placeholders, falls back to English, and plural helper works', () => {
  addStrings({ en: { 'zz.only': 'Only {x}' }, es: {} });
  setLang('es');
  assert.equal(t('home.who'), '¿Quién juega?');
  assert.equal(t('zz.only', { x: 'English' }), 'Only English');
  assert.equal(tn('stickers.count', 1), '¡Tienes 1 pegatina!');
  assert.equal(tn('stickers.count', 4), '¡Tienes 4 pegatinas!');
  setLang('en');
  assert.equal(t('home.hi', { name: 'Isabella' }), 'Hi Isabella! Let’s explore!');
  assert.equal(t('no.such.key'), 'no.such.key');
  assert.equal(LANGS.length, 2);
});

test('big-kid quips come in several variants in both languages', async () => {
  const { quip } = await import('../src/core/persona.ts');
  setLang('en');
  const seen = new Set<string>();
  for (let i = 0; i < 40; i++) seen.add(quip('big.found'));
  assert.ok(seen.size >= 4, 'found quips vary');
  for (let i = 0; i < 10; i++) assert.notEqual(quip('big.strike1'), quip('big.strike1'), 'never the same line twice in a row');
  setLang('es');
  assert.match(quip('big.intro', { n: 5 }), /5/);
  setLang('en');
});
