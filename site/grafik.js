// Etkileşimli fonksiyon grafiği. Kullanımı: sablon/ornek/index.html
// grafik("#kutu", {x:[a,b], y:[a,b], ayrik:true, kaydirici:{a:{ad,min,max,adim,deger}}, egriler:[{ad, f:(x,p)=>…}], not:p=>"…"})
function grafik(hedef, ayar) {
  const kutu = document.querySelector(hedef)
  const {x:[x0,x1], y, egriler, kaydirici={}, ayrik=false, xAd="x", aciklama="Fonksiyon grafiği"} = ayar
  if (egriler.length>3) throw new Error("Bir grafikte en fazla üç eğri kullan.")
  const sayi = v => Number.isFinite(v) ? (Math.abs(v)<5e-13?0:v).toLocaleString("tr-TR",{maximumFractionDigits:3}) : "tanımsız"
  const p = Object.fromEntries(Object.entries(kaydirici).map(([k,v]) => [k, v.deger]))
  const guvenli = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;")
  kutu.classList.add("flow","grafik")
  kutu.dataset.grafik = ""
  kutu.innerHTML = (egriler.length>1 ? `<div class="gr-lejant">${egriler.map((e,i) => `<span><i style="background:var(--seri-${i+1})"></i>${guvenli(e.ad)}</span>`).join("")}</div>` : "")+
    `<svg role="img" tabindex="0" aria-label="${guvenli(aciklama)}. Değerleri okumak için sol ve sağ ok tuşlarını kullan."></svg>
    <div class="gr-oku" aria-live="polite"></div>
    <div class="gr-ayar">${Object.entries(kaydirici).map(([k,v]) => `<label><span>${guvenli(v.ad||k)} <output></output></span><input type="range" data-k="${k}" min="${v.min}" max="${v.max}" step="${v.adim}" value="${v.deger}"></label>`).join("")}</div>
    ${ayar.not?'<p class="gr-not"></p>':""}`
  const svg = kutu.querySelector("svg"), oku = kutu.querySelector(".gr-oku")
  const H = 270, sol = 46, sag = 14, ust = 14, alt = 30, kimlik = "gr"+Math.random().toString(36).slice(2,8)
  const adimlar = (a,b,n) => {
    const ham = (b-a)/n, us = 10**Math.floor(Math.log10(ham)), s = [1,2,5,10].find(m => m*us>=ham*.999)*us
    const r = []
    for (let k=Math.ceil(a/s-1e-9); k*s<=b+s*1e-9; k++) r.push(k*s)
    return r
  }
  let W = 600, imlec = null, X, Y, x2
  function ciz() {
    W = Math.max(240, svg.clientWidth || 600)
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("height", H)
    const N = Math.min(800, Math.round(W)), xs = []
    if (ayrik) for (let n=Math.ceil(x0); n<=x1; n++) xs.push(n)
    else for (let i=0; i<=N; i++) xs.push(x0+(x1-x0)*i/N)
    const degerler = egriler.map(e => xs.map(v => e.f(v,p)))
    let [y0,y1] = y || [0,0]
    if (!y) {
      const d = degerler.flat().filter(Number.isFinite)
      y0 = Math.min(0,...d); y1 = Math.max(0,...d)
      const pay = (y1-y0)*.08 || 1
      if (y0<0) y0 -= pay
      if (y1>0 || y0===0) y1 += pay
    }
    const pay = ayrik ? .5 : 0
    X = v => sol+(v-x0+pay)/(x1-x0+2*pay)*(W-sol-sag)
    x2 = px => x0-pay+(px-sol)/(W-sol-sag)*(x1-x0+2*pay)
    Y = v => ust+(y1-v)/(y1-y0)*(H-ust-alt)
    const taban = Y(Math.min(y1,Math.max(y0,0)))
    let h = `<clipPath id="${kimlik}"><rect x="${sol}" y="${ust-6}" width="${W-sol-sag}" height="${H-ust-alt+12}"/></clipPath><g class="gr-izgara">`
    for (const t of adimlar(y0,y1,5)) h += `<path d="M${sol} ${Y(t)}H${W-sag}"/><text x="${sol-8}" y="${Y(t)+4}" text-anchor="end">${sayi(t)}</text>`
    for (const t of adimlar(x0,x1,W<420?5:9)) if (!ayrik || Number.isInteger(t)) h += `<text x="${X(t)}" y="${H-10}" text-anchor="middle">${sayi(t)}</text>`
    h += `<path class="gr-eksen" d="M${sol} ${taban}H${W-sag}"/></g><g clip-path="url(#${kimlik})">`
    degerler.forEach((ds,i) => {
      const renk = `var(--seri-${i+1})`
      if (ayrik) {
        const kay = (i-(egriler.length-1)/2)*9
        ds.forEach((v,j) => { if (Number.isFinite(v)) h += `<path d="M${X(xs[j])+kay} ${taban}V${Y(v)}" stroke="${renk}" stroke-width="2"/><circle cx="${X(xs[j])+kay}" cy="${Y(v)}" r="4" fill="${renk}"/>` })
      } else {
        let d = "", bagli = false
        ds.forEach((v,j) => {
          if (!Number.isFinite(v)) { bagli = false; return }
          const yy = Math.max(-1e4, Math.min(1e4, Y(v)))
          d += (bagli?"L":"M")+X(xs[j]).toFixed(1)+" "+yy.toFixed(1)
          bagli = true
        })
        h += `<path d="${d}" fill="none" stroke="${renk}" stroke-width="2" stroke-linejoin="round"/>`
      }
    })
    svg.innerHTML = h+'</g><g class="gr-imlec"></g>'
    kutu.querySelectorAll("[data-k]").forEach(g => g.previousElementSibling.querySelector("output").textContent = sayi(p[g.dataset.k]))
    if (ayar.not) kutu.querySelector(".gr-not").textContent = ayar.not(p)
    goster()
  }
  function goster() {
    const g = svg.querySelector(".gr-imlec")
    if (imlec===null) { g.innerHTML = ""; oku.textContent = "Değer okumak için grafiğin üzerinde gezin."; return }
    const v = egriler.map(e => e.f(imlec,p))
    g.innerHTML = `<path d="M${X(imlec)} ${ust}V${H-alt}"/>`+v.map((q,i) => Number.isFinite(q)&&!ayrik&&Y(q)>=ust-1&&Y(q)<=H-alt+1 ? `<circle cx="${X(imlec)}" cy="${Y(q)}" r="5" fill="var(--seri-${i+1})"/>` : "").join("")
    oku.textContent = `${xAd} = ${sayi(imlec)}   `+egriler.map((e,i) => `${e.ad} = ${sayi(v[i])}`).join("   ")
  }
  const sec = v => { imlec = Math.min(x1, Math.max(x0, ayrik ? Math.round(v) : v)); goster() }
  svg.onpointermove = svg.onpointerdown = e => sec(x2(e.clientX-svg.getBoundingClientRect().left))
  svg.onpointerleave = e => { if (e.pointerType==="mouse") { imlec = null; goster() } }
  svg.onkeydown = e => {
    const yon = {ArrowLeft:-1, ArrowRight:1}[e.key]
    if (!yon) return
    e.preventDefault()
    sec((imlec ?? (x0+x1)/2)+yon*(ayrik ? 1 : (x1-x0)/40))
  }
  kutu.addEventListener("input", e => { if (e.target.dataset.k) { p[e.target.dataset.k] = Number(e.target.value); ciz() } })
  new ResizeObserver(() => { if (Math.round(svg.clientWidth)!==Math.round(W)) ciz() }).observe(svg)
  ciz()
}
