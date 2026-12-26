// Bölüm sırası birleşik föylerin konu akışına göre düzenlendi.
;(() => {
  const tablo = document.getElementById("hm3-eslestirme")
  const hm3 = DERSLER.find(d => d.id === "matematik-3")
  if (tablo) tablo.innerHTML = Site.eslestirme(hm3)

  // Tablodaki aralık ve tekil dersleri aynı sıraya dönüştür (ör. 9, 11).
  const alistirmalar = (hm3.calismaPlani || []).map(({no, vl}) => {
    const gerekli = vl.split(",").flatMap(parca => {
      const [ilk, son = ilk] = parca.trim().split(/[–-]/).map(Number)
      return Array.from({length:son-ilk+1}, (_,i)=>ilk+i)
    })
    return {no, gerekli, sira:Math.max(...gerekli)}
  })
  const alistirmaSatiri = sira => alistirmalar.filter(a=>a.sira===sira).map(({no})=>
    `<label class="hm-alistirma" id="ubung-${no}">
      <input type="checkbox" value="ubung-${no}" aria-label="Übung ${no} tamamlandı">
      <strong>Übung ${no}</strong><span></span>
    </label>`).join("")

  const yt = (id, ad) => [id, ad, "https://www.youtube.com/watch?v="+id]
  const ders = (n, id, ad) => yt(id, "Chasnov "+n+" · "+ad)
  const buders = (path, ad) => ["bu-"+path, "BUders · "+ad, "https://www.buders.com/altsayfa/"+path+".html"]
  const bir = ad => buders("birinci_mertebe_diferansiyel_denklemler",ad)
  const yuksek = buders("yuksek_mertebe_diferansiyel_denklemler","Yüksek mertebe ve belirsiz katsayılar")
  const sistem = buders("diferansiyel_denklem_sistemi","Diferansiyel denklem sistemleri")
  const mit = (n, ad) => ["mit"+n, "MIT 18.03 · Lecture "+n+" – "+ad, "https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/resources/lecture-videos/"]
  const weitz = (id, ad) => ["weitz"+id,"Weitz · "+ad,"https://weitz.de/haw-videos/"]
  const plan = [
    {ad:"Trennung der Variablen", hedef:"Değişkenleri ayır, başlangıç koşulundan sabiti bul ve çözümün tanım aralığını belirle.",
     ana:[ders(1,"CYs5wEm2Kic","Diferansiyel denklemlere giriş"),ders(3,"f71LwIVrSLU","Değişkenlerine ayrılabilir denklemler"),ders(4,"f3IREJkigpk","Değişkenlerine ayırma örneği")],
     alternatif:[bir("Giriş ve ayrılabilir denklemler · 1–3")]},
    {ad:"Lineare und homogene DGL", hedef:"Birinci mertebe lineer denklemi çöz. Sabit katsayılı denklemin karakteristik polinomunu oluştur.",
     ana:[ders(5,"YDzuN6t_9lM","Birinci mertebe lineer denklemler"),ders(6,"U9tYvDQ8XgA","Lineer denklem örneği"),ders(11,"fseEhS2WWyY","Süperpozisyon prensibi"),ders(12,"_WzTvPVJSLA","Wronski determinantı"),ders(13,"4mB1jpU9pRM","Sabit katsayılı homojen denklemler"),ders(14,"2EP8eHT_iSI","Farklı reel kökler")],
     alternatif:[bir("İntegral çarpanı ve sabitlerin değişimi"),yuksek]},
    {ad:"Nullstellen und inhomogene DGL", hedef:"Kök türüne göre homojen çözümü yaz. Sağ tarafa uygun özel çözüm biçimini (Ansatz) seç.",
     ana:[ders(15,"STajfYttmqw","Kompleks kökler I"),ders(16,"arSK00VyuH8","Kompleks kökler II"),ders(17,"PiU6B0gfFJk","Katlı kökler I"),ders(18,"_G4pH3CAMWs","Katlı kökler II"),ders(19,"XlMt_OWh-7I","Homojen olmayan denklemler"),ders(20,"on-yfARiQ7M","Üstel fonksiyonlar"),ders(21,"BiuT5qSQi8I","Sinüs ve kosinüs I"),ders(22,"E0xBFATGy8Y","Sinüs ve kosinüs II"),ders(23,"DSHhfx0tsU4","Polinomlar")],
     alternatif:[yuksek]},
    {ad:"Resonanz und Potenzreihenansatz", hedef:"Rezonansı tanı. Kuvvet serisini denkleme yerleştir, indeksleri kaydır ve katsayı bağıntısını çıkar.",
     ana:[ders(24,"b5JhtjTfxV0","Rezonans"),ders(36,"nkOjzzWmDmA","Kuvvet serileriyle çözüm"),ders(37,"-1O06yWQiVA","Airy denklemi I"),ders(38,"aGy6mqb50K8","Airy denklemi II")],
     ek:[ders(25,"RF9EyZCGGx0","RLC devresi"),ders(26,"gwkBOH7EClo","Yay ve kütle sistemi")],
     alternatif:[buders("diferansiyel_denklem_cozumunde_seri_yaklasimi","Seri çözümleri")]},
    {ad:"Picard-Iteration und Picard-Lindelöf", hedef:"Yüksek mertebeli denklemi birinci mertebe sisteme çevir. Picard adımlarını hesapla ve varlık ile teklik koşullarını açıkla.",
     ana:[yt("-NrfYjEjc-o","Picard iterasyon metodu"),yt("bbWye4wzt5k","Picard ardışık yaklaşımlar yöntemi")],
     tamam:[weitz("picard","Eindeutigkeit von Lösungen (Picard-Lindelöf) und Lipschitz-Stetigkeit · 19 dk")]},
    {ad:"Lineare Differentialgleichungssysteme", hedef:"y′ = Ay sistemini çöz, temel çözüm matrisini kur ve matris üstelini hesapla.",
     ana:[ders(39,"ASYKt0P7I9c","Lineer denklem sistemleri"),ders(40,"8e_ux_E0dJ0","Farklı reel özdeğerler")],
     tamam:[mit(29,"Matrix Exponentials")],alternatif:[sistem]},
    {ad:"Diagonalisierung und inhomogene Systeme", hedef:"Kompleks özdeğerlerden reel çözümler oluştur. Köşegenleştirme ve sabitlerin değişimi yöntemlerini uygula.",
     not:"V6–V7 föyünün 2. sayfasında homojen olmayan sistemin çözüm formülünün türetilmesi sınav için önemli olarak işaretlenmiş.",
     ana:[ders(41,"NnK_mJYIrxk","Kompleks özdeğerler")],tamam:[mit(28,"Matrix Methods for Inhomogeneous Systems"),mit(30,"Decoupling Linear Systems")],
     ek:[ders(46,"-pXnfzQfupE","Bağlı osilatörler"),ders(47,"cU4b1vI-J2k","Normal modlar ve özdeğerler"),ders(48,"xtFUMtHjzAE","Normal modlar ve özvektörler")],alternatif:[sistem]},
    {ad:"Transportgleichung", hedef:"Adi ve kısmi denklemleri ayırt et. Taşıma denkleminin çözümünü başlangıç verisinden bul.",
     ana:[yt("3JaQy2ewMf8","Dr Peyam · Transport Equation")],tamam:[ders(52,"c-ycLR36_e8","Isı ve difüzyon denklemi")]},
    {ad:"Wärmeleitung und Separationsansatz", hedef:"u(x,t) = X(x)T(t) ile ısı denklemini iki adi denkleme ayır. Sınır koşullarından özdeğerleri bul.",
     ana:[ders(53,"gVnGx254yFE","Değişkenlerine ayırma"),ders(54,"kSVTvqS3Xyw","Özdeğerler")],
     sonra:[ders(55,"hSpNe26QQgs","Fourier serileriyle çözüm"),ders(56,"0TbiwyvedS8","Isı denklemi örneği")]},
    {ad:"Fourierreihen", hedef:"Ortogonallikten yararlanarak a₀, aₙ ve bₙ katsayılarını hesapla ve Fourier serisini yaz.",
     not:"Ardından V9’a dönüp 55 ve 56. videoları izle.",
     ana:[ders(49,"AhDfs2baY4Y","Fourier serileri"),ders(50,"v5aithNXpE0","Sinüs ve kosinüs serileri"),ders(51,"TBAcIBUuwTA","Üçgen dalga örneği")],
     alternatif:[weitz("geo","Geometrische Intuition hinter der Fourier-Analysis · 20 dk"),weitz("poly","Fourierpolynome · 32 dk")]},
    {ad:"Konvergenz und Wellengleichung", hedef:"Fourier serisinin yakınsaklığını incele. Titreşen telin başlangıç koşullarını dalga denklemine uygula.",
     ana:[yt("ywrgWRSQ3PY","Dalga denklemi ve titreşen tel")],tamam:[weitz("konv","Konvergenz von Fourierreihen · 8 dk")],
     alternatif:[yt("QTZz61rjnm4","NPTEL · The Wave Equation – Separation of Variables")]},
    {ad:"Komplexe Fourierreihen und Fouriertransformation", hedef:"Reel seriden kompleks gösterime geç. Fourier dönüşümünü ve konvolüsyonu (Faltung) uygula.",
     ana:[weitz("period","Fourierpolynome für Funktionen mit anderen Perioden · 8 dk"),weitz("komplex","Trigonometrische Polynome / Fourier-Analysis im Komplexen · 11 dk"),weitz("ft","Kontinuierliche Fouriertransformation · 20 dk")],
     tamam:[yt("RHgbKfbuH6U","Faltungssatz der Fouriertransformation")]},
    {ad:"Exakte DGL und Potentialgleichung", hedef:"P dx + Q dy = 0 denkleminin tamlığını kontrol et ve potansiyel fonksiyonu bul.",
     not:"V13 föyünde yalnızca ikinci sayfa sınav dışı olarak işaretlenmiş.",ana:[bir("Tam Diferansiyel bölümü")]}
  ]
  const gruplar = {ana:"Ana kaynak",tamam:"Tamamlayıcı",sonra:"V10’dan sonra izle",alternatif:"Alternatif anlatım",ek:"İsteğe bağlı uygulamalar"}
  const prefix = "donem-notlari:hm3:video:v1:"
  customElements.define("hm3-plan",class extends HTMLElement {
    connectedCallback() {
      const grup = (d,k) => !d[k] ? "" : `<strong class="hm-grup">${gruplar[k]}</strong>`+
        d[k].map(([id,ad,url])=>`<div class="hm-satir">
          ${["ek","alternatif"].includes(k) ? "" : `<label><input type="checkbox" value="${id}" aria-label="${ad} tamamlandı"></label>`}
          <a target="_blank" rel="noopener noreferrer" href="${url}">${ad}</a></div>`).join("")
      this.innerHTML = `<strong class="hm-toplam" aria-live="polite"></strong>
        <progress aria-label="Çalışma ilerlemesi"></progress>
        <small>İşaretlerin bu tarayıcıda saklanır. Alternatifler ve isteğe bağlı uygulamalar sayılmaz.</small>
        <small>MIT ve Weitz arşivlerinde video başlığını, BUders listelerinde bölüm adını ara.</small>
        ${plan.map((d,i)=>`<details class="hm-v" id="v${i+1}">
          <summary><span>V${i+1}</span>${d.ad}<output></output></summary>
          <div class="hm-ic"><p>${d.hedef}</p>${d.not?`<p><b>Föy notu</b> · ${d.not}</p>`:""}
          ${Object.keys(gruplar).map(k=>grup(d,k)).join("")}</div></details>${alistirmaSatiri(i+1)}`).join("")}`
      const kutular = [...this.querySelectorAll("input")]
      const say = () => {
        const n = kutular.filter(k=>k.checked).length
        const bar = this.querySelector("progress")
        bar.max = kutular.length
        bar.value = n
        this.querySelector(".hm-toplam").textContent = n+" / "+kutular.length+" çalışma tamamlandı"
        const biten = new Set()
        for(const v of this.querySelectorAll(".hm-v")){
          const toplam = v.querySelectorAll("input").length
          const izlenen = v.querySelectorAll(":checked").length
          v.querySelector("output").textContent = izlenen+"/"+toplam
          if(toplam && izlenen===toplam) biten.add(Number(v.id.slice(1)))
        }
        for(const {no,gerekli,sira} of alistirmalar){
          const satir = this.querySelector("#ubung-"+no)
          const hazir = gerekli.every(v=>biten.has(v))
          const bitti = satir.querySelector("input").checked
          satir.classList.toggle("hazir",hazir && !bitti)
          satir.querySelector("span").textContent = bitti ? "Çözüldü" : hazir ? "Çözmeye hazır" : "V"+sira+" sonrası"
        }
      }
      const uyari = () => this.querySelector("small").textContent = "Tarayıcı kayda izin vermiyor. İşaretlerin sayfa kapanınca silinebilir."
      const oku = () => {
        try { for(const k of kutular) k.checked = localStorage.getItem(prefix+k.value)==="1" }
        catch { uyari() }
        say()
      }
      this.onchange = e => {
        const k = e.target
        try {
          if(k.checked) localStorage.setItem(prefix+k.value,"1")
          else localStorage.removeItem(prefix+k.value)
        } catch { uyari() }
        say()
      }
      this.oku = oku
      window.addEventListener("storage",oku)
      window.addEventListener("pageshow",oku)
      oku()
    }
    disconnectedCallback(){
      window.removeEventListener("storage",this.oku)
      window.removeEventListener("pageshow",this.oku)
    }
  })
})()
