# Dönem Notları

Sinyaller ve Sistemler, Olasılık Teorisi, Yüksek Matematik 3 ve FUB için ortak çalışma sitesi.

- Ana sayfada dört ders, föylerin durumu ve sıradaki tekrarlar görünür.
- Her föyde altı adımlı tekrar takvimi, konu dizini, arama, test ve formül bölümü vardır.
- `datas`, Übung sorularını ders ve föye göre şifreli olarak saklar.

Çalışma kayıtları ve arşiv yalnızca kullandığın tarayıcıda durur. Cihazlar arasında eşitlenmez. Arşivin şifreli yedeği indirilebilir, tekrar takviminin yedeği yoktur.

## FUB

[Föy 1 · Klasik fizikten kuantum mekaniğine](fub/foy-01/) içinde 8 etkileşimli örnek, 15 soruluk test ve 31 formül kartı var. Formüller diğer föylerle aynı KaTeX altyapısını kullanır. Etkileşimli örnekler ve test bu föyün `deney.js` ve `deney.css` dosyalarındadır.

Eski siteyle aynı tarayıcı ve alan adında kayıtlı bölüm işaretleri ve tekrar geçmişi ilk açılışta kopyalanır. Mevcut Dönem Notları kayıtlarının üzerine yazılmaz. Sonraki değişiklikler iki site arasında eşitlenmez.

Şifreli sorular için `datas` sayfasında **FUB arşivini aktar** seçeneğini kullan. Dönem Notları arşivin varsa önce kilidini aç. Eski arşiv algılanmazsa `.fub` yedeğini **Yedek içe aktar** ile ekleyebilirsin. Henüz arşivin yoksa **Yedekten geri yükle** seçeneğini kullan. Her iki durumda da eski FUB parolan gerekir. Aynı sorular yeniden eklenmez.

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

Testleri çalıştırmak için `node --test test/*.cjs` komutunu kullan.

## Yayın

GitHub Pages kaynağı olarak `main` dalının kök klasörünü seç. Formüller, siteyle birlikte gelen KaTeX ile çizilir (MIT, `site/katex/LICENSE`). Yazı tipleri IBM Plex Sans ve IBM Plex Mono (OFL, `site/yazi/LICENSE`).
