# Akor Transpoze 🎸

Şarkı akorlarını istediğin tona taşıyan, tarayıcıda çalışan küçük bir araç.

**[Canlı demoyu aç](https://oguzhaniscn1.github.io/akor-transpoze/)**

[![Akor Transpoze ekran görüntüsü](docs/ekran-goruntusu.png)](https://oguzhaniscn1.github.io/akor-transpoze/)

## Özellikler

- Tonu yarım ses adımlarla değiştirme
- Kapoya göre basılacak akorları gösterme
- Akorları sözlerin üstünde, aynı sütunda tutma
- `[Am]` gibi söz içine yazılmış akorları tanıma
- Diyez veya bemol yazımı
- Son şarkıyı tarayıcıda hatırlama, koyu tema ve mobil görünüm

Şarkılar hiçbir yere gönderilmez, her şey tarayıcında kalır.

## Çalıştırma

Kurulum gerektirmez, yalnızca basit bir yerel sunucu ister:

```bash
git clone https://github.com/Oguzhaniscn1/akor-transpoze.git
cd akor-transpoze
python3 -m http.server 8000
```

Sonra `http://localhost:8000` adresini aç.

## Test

Node.js 22 veya daha yenisi ile:

```bash
npm test
```

## Yapı

- `js/akor.js`: akorları tanıyan ve kaydıran saf fonksiyonlar
- `js/uygulama.js`: arayüz
- `tests/`: testler
