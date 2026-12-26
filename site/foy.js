// Föy sayfasının çevresini kurar. Sayfada yalnızca <section> bölümleri yazılır.
;(() => {
  const {simdi, kacis, iki, kok} = Site
  const el = id => document.getElementById(id)
  const yeni = html => { const t=document.createElement("template"); t.innerHTML=html.trim(); return t.content.firstElementChild }
  const main = document.querySelector("main")
  const secs = [...main.querySelectorAll(":scope > section")]
  const sade = s => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").replace(/ß/g,"ss")

  if (simdi) {
    document.documentElement.dataset.renk = simdi.ders.renk
    document.title = `${simdi.baslik || simdi.ad} · ${simdi.ders.ad}`
  }
  const baslik = simdi ? simdi.baslik || simdi.ad : document.title

  // Üst çubuk, konu dizini ve sayfa iskeleti
  const secenekler = Site.katalog.map(f =>
    `<option value="${kacis(f.url)}"${f===simdi?" selected":""}>${kacis(f.ders.ad+" · "+f.ad+(f.baslik?" · "+f.baslik:""))}</option>`).join("")
  document.body.prepend(yeni(`<header><div>
    <a class="brand" href="${kacis(Site.anaSayfa || kok+"index.html")}" aria-label="Dönem Notları, ana sayfa">${Site.marka}</a>
    <select id="switch" aria-label="Ders ve föy seç">${simdi?"":'<option value="">Föy seç</option>'}${secenekler}</select>
    <button id="menu" aria-expanded="false" aria-controls="nav">Dizin</button>
    <input id="find" type="search" placeholder="Konu ara" aria-label="Föyde bir terim ara"></div>
    <div id="results" hidden></div></header>`))
  const layout = yeni('<div class="layout"></div>')
  const nav = yeni(`<nav id="nav" aria-label="Konu dizini">${Site.eslestirme(simdi?.ders, true)}<div id="tekrar-listesi" hidden></div>
    <span class="cap">${simdi?"FÖY "+iki(simdi.no)+" / ":""}İÇİNDEKİLER</span></nav>`)
  main.before(layout)
  layout.append(nav, yeni(`<a id="localData" href="${kok}data/index.html${simdi?"?foy="+simdi.id:""}">datas</a>`), main)

  const ilk = secs[0]
  ilk.prepend(
    yeni(`<span class="cap">${simdi?kacis(simdi.ders.ad.toLocaleUpperCase("tr"))+" &nbsp; / &nbsp; FÖY "+iki(simdi.no):"ŞABLON"}</span>`),
    yeni(`<h1>${kacis(baslik)}</h1>`))
  if (simdi) {
    const giris = ilk.querySelector(":scope > .intro")
    ;(giris || ilk.querySelector("h1")).after(yeni('<div id="tekrar" role="region" aria-label="Aralıklı tekrar" hidden></div>'))
  }
  if (Site.listedeYok) ilk.querySelector("h1").after(yeni('<p class="bos">Bu klasör <code>dersler.js</code> listesinde yok. Föyü ilgili dersin <code>foyler</code> satırına ekle.</p>'))

  // Bir bölümde başlıktan başka içerik yoksa boş sayılır.
  const bos = s => {
    const k = s.cloneNode(true)
    k.querySelectorAll("h1,h2,.cap,style,script").forEach(x => x.remove())
    return !k.textContent.trim() && !k.querySelector("img,svg,canvas,div[id]")
  }
  let kayit = new Set
  const anahtar = Site.bolumAnahtari(simdi ? simdi.id : "sablon")
  const oku = () => { try { kayit = new Set(JSON.parse(localStorage.getItem(anahtar) || "[]")) } catch { kayit = new Set } }
  const isaretler = []
  secs.forEach((s, i) => {
    const ad = s.dataset.nav || s.querySelector("h2")?.textContent || "Bölüm "+i
    const link = yeni(`<a href="#${s.id}"><span>${iki(i)}</span>${kacis(ad)}</a>`)
    nav.append(link)
    if (!i) return
    s.prepend(yeni(`<span class="cap">BÖLÜM ${iki(i)}</span>`))
    if (bos(s)) {
      link.classList.add("empty")
      s.append(yeni('<p class="bos">Bu bölüm henüz boş.</p>'))
      return
    }
    const son = yeni('<div class="end"><button></button></div>'), b = son.firstElementChild
    b.onclick = () => {
      oku()
      kayit.has(s.id) ? kayit.delete(s.id) : kayit.add(s.id)
      try { localStorage.setItem(anahtar, JSON.stringify([...kayit])) } catch {}
      isaretle()
    }
    if (secs[i+1]) son.append(yeni(`<a href="#${secs[i+1].id}">Sonraki konu →</a>`))
    s.append(son)
    isaretler.push({id:s.id, b, link})
  })
  if (isaretler.length) nav.append(yeni('<div class="progress"><div id="progress"></div></div>'), yeni('<div class="tiny" id="counter"></div>'))
  function isaretle() {
    let n = 0
    for (const {id,b,link} of isaretler) {
      const ok = kayit.has(id)
      if (ok) n++
      b.setAttribute("aria-pressed", ok)
      b.textContent = ok ? "✓ Çalıştım" : "Çalıştım olarak işaretle"
      link.classList.toggle("done", ok)
    }
    if (!isaretler.length) return
    el("counter").textContent = n+" / "+isaretler.length+" bölüm çalışıldı"
    el("progress").style.width = n/isaretler.length*100+"%"
  }
  oku(); isaretle()
  window.addEventListener("storage", e => { if (e.key===anahtar || e.key===null) { oku(); isaretle() } })

  // Dizin ve föy seçici
  const menu = el("menu"), search = el("find"), results = el("results"), pick = el("switch")
  const toggle = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open) }
  menu.onclick = () => { toggle(!nav.classList.contains("open")); results.hidden = true }
  nav.addEventListener("click", e => { if (e.target.closest("a")) toggle(false) })
  pick.onchange = () => { if (pick.value) location.href = pick.value }
  window.addEventListener("pageshow", () => { pick.value = simdi ? simdi.url : "" })
  const links = [...nav.querySelectorAll(":scope > a")]
  function highlight() {
    let pos = 0
    secs.forEach((s,i) => { if (s.getBoundingClientRect().top<=146) pos = i })
    links.forEach((l,i) => l.classList.toggle("active", i===pos))
  }
  window.addEventListener("scroll", highlight, {passive:true})

  // Test: <ol class="sorular"><li>Soru <ul><li class="dogru">…</li></ul><p>Açıklama</p></li></ol>
  const matematik = kutu => renderMathInElement(kutu, {
    delimiters:[{left:"\\[",right:"\\]",display:true},{left:"\\(",right:"\\)",display:false}], throwOnError:false})
  for (const liste of main.querySelectorAll("ol.sorular")) {
    const sorular = [...liste.children].map(li => {
      const k = li.cloneNode(true), ul = k.querySelector("ul"), p = k.querySelector("p")
      ul.remove(); p?.remove()
      return {soru:k.innerHTML.trim(), siklar:[...ul.children].map(x => ({html:x.innerHTML, dogru:x.classList.contains("dogru")})), neden:p?.innerHTML || ""}
    })
    if (!sorular.length) { liste.remove(); continue }
    const kutu = yeni('<div class="flow test"></div>')
    liste.replaceWith(kutu)
    let i = 0, puan = 0
    const ciz = odak => {
      if (i===sorular.length) {
        kutu.innerHTML = `<p class="cap">Test tamamlandı</p><div class="progress"><div class="progress-bar" style="width:100%"></div></div>
          <p class="soru" tabindex="-1">${puan} / ${sorular.length} doğru</p><button data-is="bas">Yeniden başla</button>`
      } else {
        const s = sorular[i]
        kutu.innerHTML = `<p class="cap">Soru ${i+1} / ${sorular.length}</p><div class="progress"><div class="progress-bar" style="width:${i/sorular.length*100}%"></div></div>
          <div class="soru" tabindex="-1">${s.soru}</div>
          <div class="siklar">${s.siklar.map((x,j) => `<button data-sik="${j}">${x.html}</button>`).join("")}</div>
          <div class="neden" aria-live="polite"></div>
          <button data-is="ileri" disabled>${i===sorular.length-1?"Sonucu gör":"Sonraki soru"}</button>`
      }
      matematik(kutu)
      if (odak) kutu.querySelector(".soru").focus({preventScroll:true})
    }
    kutu.onclick = e => {
      const b = e.target.closest("button")
      if (!b) return
      if (b.dataset.is==="bas") { i = puan = 0; return ciz(true) }
      if (b.dataset.is==="ileri") { i++; return ciz(true) }
      const s = sorular[i], ok = s.siklar[b.dataset.sik].dogru
      if (ok) puan++
      kutu.querySelectorAll("[data-sik]").forEach((x,j) => {
        x.disabled = true
        if (s.siklar[j].dogru) x.classList.add("dogru")
        else if (x===b) x.classList.add("yanlis")
      })
      const sonuc = kutu.querySelector(".neden")
      sonuc.innerHTML = `<strong>${ok?"✓ Doğru.":"✕ Yanlış."}</strong> ${s.neden}`
      matematik(sonuc)
      kutu.querySelector('[data-is="ileri"]').disabled = false
    }
    ciz()
  }

  // Formül kartları, arama ve kategori
  const cards = [...main.querySelectorAll("details.fx")]
  let formulAc = () => {}
  if (cards.length) {
    const groups = [...main.querySelectorAll(".fxgroup")]
    const kart = cards.map((c,i) => {
      c.id ||= "f-"+(i+1)
      c.dataset.label ||= c.querySelector("summary strong").textContent
      const metin = sade((c.dataset.simgeler || "")+" "+c.textContent+" "+(c.closest(".fxgroup")?.querySelector("h3")?.textContent || ""))
      if (!c.querySelector(".fxexpand")) c.querySelector("summary").append(yeni('<span class="fxexpand">Adımlar</span>'))
      c.append(yeni(`<div class="fxlinks">${c.dataset.konu?`<a href="#${c.dataset.konu}">← Konuya dön</a>`:"<span></span>"}<a href="#${c.closest("section").id}">Formül dizini ↑</a></div>`))
      return metin
    })
    const bar = yeni(`<div><div class="fxbar"><label>Formül ara<input id="fxfind" type="search" placeholder="Ad veya sembol"></label>
      <label>Kategori<select id="fxgroup"><option value="">Tümü</option>${groups.map((g,i) => `<option value="${i}">${kacis(g.querySelector("h3").textContent)}</option>`).join("")}</select></label></div>
      <div class="fxrow"><span id="fxcount" aria-live="polite"></span><button id="fxreset" hidden>Temizle</button><button id="fxall"></button></div></div>`)
    ;(groups[0] || cards[0]).before(bar)
    const box = el("fxfind"), group = el("fxgroup"), reset = el("fxreset"), all = el("fxall")
    const etiket = () => {
      const v = cards.filter(c => !c.hidden)
      all.hidden = !v.length
      all.textContent = v.every(c => c.open) ? "Tüm adımları kapat" : "Tüm adımları aç"
    }
    const filtre = () => {
      const kelime = sade(box.value).split(/\s+/).filter(Boolean)
      let n = 0
      cards.forEach((c,i) => {
        c.hidden = (group.value!=="" && c.closest(".fxgroup")!==groups[group.value]) || !kelime.every(t => kart[i].includes(t))
        if (!c.hidden) n++
      })
      groups.forEach(g => g.hidden = !g.querySelector(".fx:not([hidden])"))
      reset.hidden = !box.value && !group.value
      el("fxcount").textContent = n ? n+" / "+cards.length+" formül" : "Eşleşme yok. Filtreleri temizleyebilirsin."
      etiket()
    }
    const temizle = () => { box.value = group.value = ""; filtre() }
    box.oninput = group.onchange = filtre
    reset.onclick = temizle
    all.onclick = () => { const v = cards.filter(c => !c.hidden), ac = v.some(c => !c.open); v.forEach(c => c.open = ac) }
    cards.forEach(c => c.addEventListener("toggle", etiket))
    formulAc = () => {
      const c = el(decodeURIComponent(location.hash.slice(1)))
      if (!c?.classList.contains("fx")) return
      if (c.hidden) temizle()
      c.open = true
      c.scrollIntoView({block:"start"})
    }
    window.addEventListener("hashchange", formulAc)
    document.addEventListener("click", e => { const a = e.target.closest('a[href^="#f-"]'); if (a && a.hash===location.hash) formulAc() })
    filtre()
  }

  // Föy içi arama. Metin, formüller çizilmeden önce okunur.
  const alanlar = [...main.querySelectorAll("p,h2,h3,li,details.fx")]
    .filter(x => !x.closest("#tekrar,.test,.bos,.flow [data-grafik]") && !(x.tagName!=="DETAILS" && x.closest("details.fx")) && x.textContent.trim())
    .map((x,i) => ({id:x.id ||= el("not-"+i) ? "arama-"+i : "not-"+i, metin:(x.dataset.label || x.textContent).trim().replace(/\s+/g," "), ara:sade(x.textContent)}))
  function look() {
    toggle(false)
    const key = sade(search.value.trim())
    results.replaceChildren()
    results.hidden = !key
    if (!key) return
    const hits = alanlar.filter(a => a.ara.includes(key)).slice(0,12)
    for (const h of hits) {
      const a = document.createElement("a")
      a.href = "#"+h.id; a.textContent = h.metin
      a.onclick = () => { results.hidden = true; search.value = "" }
      results.append(a)
    }
    if (hits.length) matematik(results)
    else results.textContent = alanlar.length>secs.length ? "Eşleşme yok. Farklı bir terim dene." : "Bu föyde henüz aranacak not yok."
  }
  search.oninput = search.onfocus = look
  document.addEventListener("keydown", e => { if (e.key==="Escape") { results.hidden = true; toggle(false); search.blur() } })
  document.addEventListener("click", e => {
    if (!e.target.closest("header")) results.hidden = true
    if (!nav.contains(e.target) && !menu.contains(e.target)) toggle(false)
  })

  matematik(main)
  // Bölümler bu betikle taşındığı için adresteki bağlantıya yeniden git.
  window.addEventListener("load", () => { if (location.hash) { el(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); formulAc() } highlight() })
  highlight()
})()
