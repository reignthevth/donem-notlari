// Ana sayfa: üç dersin föyleri ve sıradaki tekrarlar.
;(() => {
  const P = TekrarPlan, {kacis} = Site
  const liste = document.getElementById("dersler"), sira = document.getElementById("sira")
  const gun = new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"long",timeZone:"UTC"})
  let gorulen
  const marka = document.getElementById("marka")
  marka.innerHTML = Site.marka
  marka.href = Site.anaSayfa || Site.kok+"index.html"
  function ciz() {
    gorulen = P.today()
    const hepsi = Site.katalog.map(Site.durum)
    liste.innerHTML = DERSLER.map(d => `<section class="ders" data-renk="${d.renk}" aria-labelledby="d-${d.id}">
      <div class="ders-bas">${Site.simge(d.simge, 38)}<h2 id="d-${d.id}">${kacis(d.ad)}</h2><p lang="de">${kacis(d.almanca)}</p></div>
      <div>${hepsi.filter(f => f.ders===d).map(f => `<a class="foy" href="${kacis(f.url)}">
        <span class="foy-ad"><strong>${f.ad}</strong>${f.baslik?`<span>${kacis(f.baslik)}</span>`:""}</span>
        <small>${Site.adim(f.n)}</small>${Site.cubuk(f.n)}<b data-tone="${f.tone}">${f.note}</b></a>`).join("") || '<p class="tiny">Henüz föy yok.</p>'}${Site.eslestirme(d)}
      ${d.id==="matematik-3" ? `<details class="vl-ubung" id="hm3">
        <summary>Video çalışma planı · V1–V13</summary>
        <a class="tam-plan" href="matematik-3/index.html">Tam sayfada aç →</a>
        <hm3-plan></hm3-plan>
      </details>` : ""}</div>
    </section>`).join("")
    const gelen = hepsi.filter(f => f.due).sort((a,b) => a.due.localeCompare(b.due))
    sira.innerHTML = '<h2>Sıradaki tekrarlar</h2>'+(gelen.length
      ? "<ul>"+gelen.slice(0,6).map(f => `<li data-renk="${f.ders.renk}"><a href="${kacis(f.url)}#tekrar">
          <span class="sira-ad">${Site.simge(f.ders.simge,22)}<strong>${kacis(f.ders.ad)}</strong> ${f.ad}</span>
          <span class="sira-gun"><b data-tone="${f.tone}">${f.note}</b><time datetime="${f.due}">${gun.format(new Date(f.due+"T00:00:00Z"))}</time></span></a></li>`).join("")+"</ul>"
      : "<p>Bir föydeki ilk çalışmanı kaydettiğinde tekrar günleri burada sıralanır.</p>")
  }
  const kontrol = () => { if (gorulen!==P.today()) ciz() }
  window.addEventListener("storage", e => { if (e.key===null || e.key.startsWith(Site.tekrarOneki)) ciz() })
  window.addEventListener("pageshow", e => { if (e.persisted) ciz() })
  window.addEventListener("focus", kontrol)
  setInterval(kontrol, 60000)
  ciz()
})()
