// Ana sayfa ve föylerin paylaştığı adresler, kayıt anahtarları ve küçük yardımcılar.
const Site = (() => {
  const kok = new URL("..", document.currentScript.src).href
  const surum = typeof DERSLER_SURUMU === "string" ? DERSLER_SURUMU : "20261226-5"
  const yerel = new URL(kok).protocol === "file:"
  // Yayında klasör adresini kullan; sürüm parametresi önbellekteki eski föyü engeller.
  const sayfa = klasor => `${kok}${klasor ? klasor+"/" : ""}${yerel ? "index.html" : "?v="+encodeURIComponent(surum)}`
  const anaSayfa = sayfa("")
  const iki = n => String(n).padStart(2, "0")
  const kacis = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;")
  // Dersin genel çalışma planını, sayfa değiştirmeden açılabilen bir tablo olarak göster.
  function eslestirme(ders, acik=false) {
    if (!Array.isArray(ders?.calismaPlani) || !ders.calismaPlani.length) return ""
    return `<details class="vl-ubung"${acik?" open":""}>
      <summary>Vorlesung–Übung eşleştirmesi</summary>
      <table aria-label="Vorlesung ve Übung eşleştirmesi">
        <thead><tr><th scope="col">Übung</th><th scope="col">Gerekli VL</th></tr></thead>
        <tbody>${ders.calismaPlani.map(es => `<tr><th scope="row">Übung ${kacis(es.no)}</th><td>VL ${kacis(es.vl)}${es.not?`<sup>${kacis(es.not)}</sup>`:""}</td></tr>`).join("")}</tbody>
      </table>
      ${ders.calismaPlaniNotu?`<p class="vl-ubung-not">${kacis(ders.calismaPlaniNotu)}</p>`:""}
    </details>`
  }
  const katalog = DERSLER.flatMap(ders => ders.foyler.map(foy => ({
    ders, no: foy.no, id: ders.id+"/"+foy.no,
    ad: "Föy "+foy.no,
    baslik: foy.baslik || "",
    url: sayfa(`${ders.id}/foy-${iki(foy.no)}`)
  })))
  // Ders ve föy numarası klasör adından okunur. Sayfanın içine kimlik yazmak gerekmez.
  const yol = decodeURI(location.pathname).match(/\/([^/]+)\/foy-(\d+)\/(?:index\.html)?$/)
  const simdikiDers = yol && DERSLER.find(d => d.id===yol[1])
  const simdi = simdikiDers ? katalog.find(f => f.id===yol[1]+"/"+Number(yol[2])) || null : null
  const tekrarOneki = "donem-notlari:tekrar:v1:"
  const tekrarAnahtari = id => tekrarOneki+id
  const bolumAnahtari = id => "donem-notlari:bolum:v1:"+id
  // Aynı GitHub Pages alanındaki eski FUB kayıtlarını bir kez kopyala.
  // Eski sitede bölüm işaretleri sıfırdan başlayan sıra numaralarıydı.
  function fubKayitlariniTasi() {
    const id = "fub/1"
    const bolumler = ["durum","belirsizlik","de-broglie","fotoelektrik","cift-yarik","schrodinger","kati-hal","test","formuller"]
    const aktar = (hedef, kaynak, donustur) => {
      try {
        if (localStorage.getItem(hedef)!==null) return
        const eski = localStorage.getItem(kaynak)
        if (eski!==null) localStorage.setItem(hedef, JSON.stringify(donustur(eski)))
      } catch { /* Bozuk kayıt veya erişim engeli diğer dersleri etkilemesin. */ }
    }
    aktar(tekrarAnahtari(id), "fub-notlari:tekrar:v1:1", raw => TekrarPlan.read(raw))
    aktar(bolumAnahtari(id), "fub-foy1-v1", raw => {
      const liste = JSON.parse(raw)
      if (!Array.isArray(liste) || !liste.every(i => Number.isInteger(i) && i>=0 && i<bolumler.length))
        throw new Error("Geçersiz bölüm kaydı")
      return liste.map(i => bolumler[i])
    })
  }
  fubKayitlariniTasi()
  function durum(f) {
    try {
      const kayit = TekrarPlan.read(localStorage.getItem(tekrarAnahtari(f.id)))
      const [note, tone] = TekrarPlan.status(kayit)
      return {...f, n:kayit.length, note, tone, due:TekrarPlan.due(kayit)}
    } catch { return {...f, n:0, note:"Kayıt okunamadı", tone:"late", due:null} }
  }
  const cubuk = n => '<span class="tr-track" aria-hidden="true">'+
    Array.from({length:6}, (_,i) => `<i${i<n?' class="tr-full"':""}></i>`).join("")+"</span>"
  const adim = n => n>6 ? "6/6 +"+(n-6) : n+"/6"
  const simge = (d, en=30) => `<svg class="simge" viewBox="0 0 40 36" width="${en}" height="${en*.9}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
  const marka = simge("M4 10L20 3L36 10L20 17ZM4 18L20 25L36 18M4 26L20 33L36 26", 32)+"<span>Dönem Notları</span>"
  return {kok, anaSayfa, iki, kacis, eslestirme, katalog, simdi, listedeYok:!!yol&&!simdi, tekrarOneki, tekrarAnahtari, bolumAnahtari, durum, cubuk, adim, simge, marka}
})()
