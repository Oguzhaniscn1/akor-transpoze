import test from 'node:test';
import assert from 'node:assert/strict';
import { akorKaydir, akorMu, akorSatiriMi, metinKaydir } from '../js/akor.js';

const duz = (...a) => metinKaydir(...a).map((s) => s.metin).join('\n');

test('akorları tanır', () => {
  for (const a of ['C', 'Am', 'F#m7', 'Bbmaj7', 'Dsus4', 'G/B', 'C#dim', 'Cadd9', 'E7#9', 'Am7(b5)']) assert.ok(akorMu(a), a);
  for (const a of ['Ali', 'Bu', 'Dam', 'H', 'c', 'Gel', 'A/']) assert.ok(!akorMu(a), a);
});

test('yarım ses kaydırır ve başa sarar', () => {
  assert.equal(akorKaydir('B', 1), 'C');
  assert.equal(akorKaydir('C', -1), 'B');
  assert.equal(akorKaydir('Am7', 3), 'Cm7');
  assert.equal(akorKaydir('Cb', 0), 'B');
});

test('bas sesini de kaydırır', () => assert.equal(akorKaydir('G/B', 2), 'A/C#'));

test('bemol yazımını kullanır', () => {
  assert.equal(akorKaydir('A', 1), 'A#');
  assert.equal(akorKaydir('A', 1, true), 'Bb');
});

test('12 yarım ses aynı akoru verir', () => assert.equal(akorKaydir('F#m', 12), 'F#m'));

test('söz satırını akor sanmaz', () => {
  assert.ok(akorSatiriMi('Am  F | C G x2'));
  assert.ok(!akorSatiriMi('A gel bana'));
  assert.ok(!akorSatiriMi(''));
});

test('akorların sütununu korur', () => {
  assert.equal(duz('C    G    Am', 1), 'C#   G#   A#m');
  assert.equal(duz('C D', 1), 'C# D#');
});

test('köşeli parantezli akorları çevirir, diğerlerine dokunmaz', () => {
  assert.equal(duz('[Am]Merhaba [Nakarat]', 2), '[Bm]Merhaba [Nakarat]');
});

test('Windows satır sonlarını kabul eder', () => assert.equal(duz('C\r\nsöz', 2), 'D\nsöz'));
