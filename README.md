# Dönem Notları

Sinyaller ve Sistemler, Olasılık Teorisi ve Yüksek Matematik 3 için tek bir çalışma sitesi. Föyler şimdilik boştur.

- Ana sayfada üç ders, föylerin durumu ve sıradaki tekrarlar görünür.
- Her föyde altı adımlı tekrar takvimi, konu dizini, arama, test ve formül bölümü vardır.
- `datas`, Übung sorularını ders ve föye göre şifreli olarak saklar.

Çalışma kayıtları ve arşiv yalnızca kullandığın tarayıcıda durur. Cihazlar arasında eşitlenmez. Arşivin şifreli yedeği indirilebilir, tekrar takviminin yedeği yoktur.

## Yeni föy eklemek

1. `sablon/foy/` klasörünü dersin altına kopyala. Örneğin `olasilik/foy-02/`.
2. `dersler.js` içinde o dersin `foyler` listesine satır ekle: `{no: 2, baslik: "Kısa başlık"},`

3. Yeni yayın için `dersler.js` içindeki `DERSLER_SURUMU` değerini ve güncel HTML sayfalarındaki `dersler.js`, `ortak.js`, `ana.js` ve `foy.js` sürüm parametrelerini değiştir. Böylece eski ders listesi veya föy sayfası tarayıcı önbelleğinde kalmaz.

Föy numarası klasör adından okunur. Dizin, bölüm numaraları, tekrar takvimi ve ilerleme kaydı kendiliğinden oluşur.

## Not yazmak

Föyün `index.html` dosyasında yalnızca `<section>` bölümlerini doldur. Her bölümün benzersiz bir `id` değeri olmalı. İlerleme bu değere göre kaydedilir.

| Parça | Yazımı |
| --- | --- |
| Satır içi formül | `\(x^2\)` |
| Ayrı satırda formül | `\[ x^2 \]` |
| Test sorusu | `<ol class="sorular">`, doğru şıkta `class="dogru"` |
| Formül kartı | `<details class="fx" id="f-...">` |
| Grafik | `grafik("#kutu", {...})` |

Hepsinin çalışan örneği `sablon/ornek/index.html` dosyasındadır.

## Tema

Renkler ve yazı tipleri `site/tema.css` içindedir. Açık ve koyu görünüm cihaz ayarını izler.

## Yerelde açmak

`index.html` dosyasını tarayıcıda aç, kurulum gerekmez. `datas` arşivi için sayfanın HTTPS veya `localhost` üzerinden açılması gerekir:

```bash
python3 -m http.server
```

Tarih hesabının testleri: `node --test test/plan.test.cjs`

## Yayın

GitHub Pages kaynağı olarak `main` dalının kök klasörünü seç. Formüller, siteyle birlikte gelen KaTeX ile çizilir (MIT, `site/katex/LICENSE`). Yazı tipleri IBM Plex Sans ve IBM Plex Mono (OFL, `site/yazi/LICENSE`).
