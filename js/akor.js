const DIYEZ = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const BEMOL = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const NOTALAR = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

const EK = '(?:maj|min|dim|aug|sus|add|m|M|\\+|°|ø|\\d+|[#b]\\d+|\\([^)\\s]*\\))*';
const AKOR = new RegExp(`^([A-G][#b]?)(${EK})(?:/([A-G][#b]?))?$`);

export function akorMu(metin) {
  return AKOR.test(metin);
}

function notaKaydir(nota, yarimSes, bemol) {
  const kaydirma = nota[1] === '#' ? 1 : nota[1] === 'b' ? -1 : 0;
  const sira = (((NOTALAR[nota[0]] + kaydirma + yarimSes) % 12) + 12) % 12;
  return (bemol ? BEMOL : DIYEZ)[sira];
}

export function akorKaydir(akor, yarimSes, bemol = false) {
  const parca = AKOR.exec(akor);
  if (!parca) return akor;
  const [, kok, ek, bas] = parca;
  return notaKaydir(kok, yarimSes, bemol) + ek + (bas ? '/' + notaKaydir(bas, yarimSes, bemol) : '');
}

const AYRAC = /^(\||-|%|x\d+|N\.C\.)$/;

/** Bütün parçaları akor olan satırlar akor satırıdır. */
export function akorSatiriMi(satir) {
  const parcalar = satir.trim().split(/\s+/).filter(Boolean);
  return parcalar.some(akorMu) && parcalar.every((p) => akorMu(p) || AYRAC.test(p));
}

/** Akorlar sözlerin üstünde kalsın diye her parçayı eski sütununa yerleştirir. */
function akorSatiriKaydir(satir, yarimSes, bemol) {
  let sonuc = '';
  for (const eslesme of satir.matchAll(/\S+/g)) {
    const bosluk = Math.max(eslesme.index - sonuc.length, sonuc ? 1 : 0);
    sonuc += ' '.repeat(bosluk) + akorKaydir(eslesme[0], yarimSes, bemol);
  }
  return sonuc;
}

export function metinKaydir(metin, yarimSes, bemol = false) {
  return metin
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((satir) => {
      if (akorSatiriMi(satir)) {
        return { tur: 'akor', metin: akorSatiriKaydir(satir.replace(/\t/g, '    '), yarimSes, bemol) };
      }
      return {
        tur: 'soz',
        metin: satir.replace(/\[([^\]\s]+)\]/g, (tam, akor) => (akorMu(akor) ? `[${akorKaydir(akor, yarimSes, bemol)}]` : tam)),
      };
    });
}
