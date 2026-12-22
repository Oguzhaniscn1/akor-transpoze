import { metinKaydir } from './akor.js';

const ORNEK = `Am        F
Bu bir örnek satır
C             G
Akorlar üstte, sözler altta

[Am]Akorları sözün [F]içine de yazabilirsin`;

const $ = (id) => document.getElementById(id);
const giris = $('giris');
const cikti = $('cikti');
const kapo = $('kapo');
const bemol = $('bemol');
let ton = 0;

function oku() {
  try {
    return JSON.parse(localStorage.getItem('akor-transpoze')) ?? {};
  } catch {
    return {};
  }
}

function kaydet() {
  try {
    localStorage.setItem('akor-transpoze', JSON.stringify({ metin: giris.value, ton, kapo: kapo.value, bemol: bemol.checked }));
  } catch {
    // Depolama kapalıysa araç kaydetmeden çalışmaya devam eder.
  }
}

function ciz() {
  // Kapo sesi yükseltir, bu yüzden basılacak akorlar aynı miktarda aşağı iner.
  const satirlar = metinKaydir(giris.value, ton - Number(kapo.value), bemol.checked);
  cikti.replaceChildren(
    ...satirlar.map(({ tur, metin }) => {
      const satir = document.createElement('span');
      satir.className = tur;
      satir.textContent = metin + '\n';
      return satir;
    }),
  );
  $('ton').textContent = ton > 0 ? `+${ton}` : ton;
  kaydet();
}

function tonDegistir(fark) {
  ton = (ton + fark) % 12;
  ciz();
}

for (let i = 0; i <= 9; i++) kapo.add(new Option(i === 0 ? 'Yok' : `${i}. perde`, i));

const kayit = oku();
giris.value = typeof kayit.metin === 'string' ? kayit.metin : ORNEK;
ton = Number.isInteger(kayit.ton) ? kayit.ton % 12 : 0;
kapo.value = /^[0-9]$/.test(kayit.kapo) ? kayit.kapo : '0';
bemol.checked = kayit.bemol === true;

$('asagi').addEventListener('click', () => tonDegistir(-1));
$('yukari').addEventListener('click', () => tonDegistir(1));
$('sifirla').addEventListener('click', () => {
  ton = 0;
  kapo.value = '0';
  ciz();
});
giris.addEventListener('input', ciz);
kapo.addEventListener('change', ciz);
bemol.addEventListener('change', ciz);
$('kopyala').addEventListener('click', async () => {
  let mesaj = 'Kopyalandı';
  try {
    await navigator.clipboard.writeText(cikti.textContent.trimEnd());
  } catch {
    mesaj = 'Kopyalanamadı, metni elle seç';
  }
  $('durum').textContent = mesaj;
  setTimeout(() => ($('durum').textContent = ''), 2500);
});

ciz();
