// Sitedeki ders ve föy listesi. Yeni föy eklerken değiştirilen tek dosya budur.
// id: klasör adı. Kayıtlar bu ada bağlıdır, sonradan değiştirme.
// renk: yesil, mavi, mor veya bakir. simge: 40×36 alanda çizilen SVG yolu.
// foyler: {no: 2, baslik: "Kısa başlık"} → <id>/foy-02/ sayfasını açar.
// Liste güncellendiğinde bu sürümü ve HTML sayfalarındaki ?v= değerlerini güncelle.
const DERSLER_SURUMU = "20261226-5"
const DERSLER = [
  {
    id: "sinyaller",
    ad: "Sinyaller ve Sistemler",
    almanca: "Signale und Systeme",
    renk: "yesil",
    // Genel Vorlesung–Übung planı, SuS dersinin tüm föylerinde ortaktır.
    calismaPlani: [
      {no: 1, vl: "1"},
      {no: 2, vl: "2–3"},
      {no: 3, vl: "2–4"},
      {no: 4, vl: "5–6"},
      {no: 5, vl: "7"},
      {no: 6, vl: "7–9"},
      {no: 7, vl: "6–7, 10"},
      {no: 8, vl: "11–12"},
      {no: 9, vl: "12–14", not: "*"},
      {no: 10, vl: "12–15"},
    ],
    calismaPlaniNotu: "* Übung 9 için VL 15’in Differenzengleichung bölümü de faydalıdır.",
    simge: "M2 18H38M2 18Q8 -4 14 18T26 18T38 18",
    foyler: [
      {no: 1, baslik: "Zeitkontinuierliche Signale"},
      {no: 2, baslik: "Signalräume"},
    ],
  },
  {
    id: "olasilik",
    ad: "Olasılık Teorisi",
    almanca: "Wahrscheinlichkeitstheorie",
    renk: "mavi",
    simge: "M2 31H38M3 29C13 29 14 5 20 5S27 29 37 29M20 5V31",
    foyler: [
      {no: 1, baslik: ""},
    ],
  },
  {
    id: "matematik-3",
    calismaPlani: [
      {no: 1, vl: "1–3"},
      {no: 2, vl: "2–4"},
      {no: 3, vl: "5–7"},
      {no: 4, vl: "5–8"},
      {no: 5, vl: "9, 11"},
      {no: 6, vl: "9–12"},
      {no: 7, vl: "2–13"},
    ],
    ad: "Yüksek Matematik 3",
    almanca: "Höhere Mathematik 3",
    renk: "mor",
    simge: "M27 6C25 1 20 3 19 10L16 27C15 34 10 35 8 30M25 18A7 7 0 1 1 11 18A7 7 0 1 1 25 18",
    foyler: [
      {no: 1, baslik: ""},
    ],
  },
  {
    id: "fub",
    ad: "FUB · Katı Hal Elektroniği",
    almanca: "Festkörperelektronik und Bauelemente",
    renk: "bakir",
    simge: "M1 18Q10 1 19 18T37 18M1 18Q10 35 19 18T37 18M1 18H37",
    foyler: [
      {no: 1, baslik: "Klasik fizikten kuantum mekaniğine"},
    ],
  },
]
