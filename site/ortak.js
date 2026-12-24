// Ana sayfa ve föylerin paylaştığı adresler, kayıt anahtarları ve küçük yardımcılar.
const Site = (() => {
  const kok = new URL("..", document.currentScript.src).href
  const iki = n => String(n).padStart(2, "0")
  const kacis = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;")
  const katalog = DERSLER.flatMap(ders => ders.foyler.map(foy => ({
    ders, no: foy.no, id: ders.id+"/"+foy.no,
    ad: "Föy "+foy.no,
    baslik: foy.baslik || "",
    url: `${kok}${ders.id}/foy-${iki(foy.no)}/index.html`
  })))
  // Ders ve föy numarası klasör adından okunur. Sayfanın içine kimlik yazmak gerekmez.
  const yol = decodeURI(location.pathname).match(/\/([^/]+)\/foy-(\d+)\/(?:index\.html)?$/)
  const simdikiDers = yol && DERSLER.find(d => d.id===yol[1])
  const simdi = simdikiDers ? katalog.find(f => f.id===yol[1]+"/"+Number(yol[2])) || null : null
  const tekrarOneki = "donem-notlari:tekrar:v1:"
  const tekrarAnahtari = id => tekrarOneki+id
  const bolumAnahtari = id => "donem-notlari:bolum:v1:"+id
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
  return {kok, iki, kacis, katalog, simdi, listedeYok:!!yol&&!simdi, tekrarOneki, tekrarAnahtari, bolumAnahtari, durum, cubuk, adim, simge, marka}
})()
