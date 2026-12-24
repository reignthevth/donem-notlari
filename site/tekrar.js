// Föy sayfasındaki tekrar takvimi. Çalışma kayıtları yalnızca bu tarayıcıdadır.
;(() => {
  const P=TekrarPlan, byId=id=>document.getElementById(id)
  const panel=byId("tekrar"), side=byId("tekrar-listesi")
  if(!panel) return
  const active=Site.simdi, current=active.id, key=Site.tekrarAnahtari
  const foyler=Site.katalog.filter(f=>f.ders===active.ders)
  const short=new Intl.DateTimeFormat("tr-TR",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})
  const fmt=d=>d?short.format(new Date(d+"T00:00:00Z")):"Tarih eklenmedi"
  const title=P.label
  const escape=Site.kacis
  const readable=(n)=>n+" çalışma · "+Math.max(0,n-1)+" tekrar"
  let rows=[],snapshot,broken=false,daySeen=P.today(),opener=null
  const modal=document.createElement("dialog")
  modal.id="tekrar-form"
  modal.setAttribute("aria-labelledby","tr-title")
  document.body.append(modal)
  const tip=document.createElement("div")
  tip.className="tr-notice"
  tip.setAttribute("role","status")
  panel.after(tip)
  function showTip(text=""){tip.textContent=text}
  function sideList(){
    const items=foyler.map(Site.durum).sort((a,b)=>(a.due||"9999").localeCompare(b.due||"9999")||a.no-b.no)
    side.innerHTML='<span class="cap">TEKRAR TAKVİMİ</span>'+items.map(x=>{
      const href=x.id===current?"#tekrar":x.url+"#tekrar"
      return `<a href="${escape(href)}" class="tr-mini" aria-label="${escape(x.ad)}, ${x.n} çalışma, ${x.note}">
        <strong>${escape(x.ad)}</strong><small>${Site.adim(x.n)}</small>
        ${Site.cubuk(x.n)}<b data-tone="${x.tone}">${x.note}</b>
      </a>`
    }).join("")
    side.hidden=false
  }
  function refresh(){
    daySeen=P.today()
    sideList()
    panel.hidden=false
    try {
      snapshot=localStorage.getItem(key(current))
      rows=P.read(snapshot)
      broken=false
    } catch {
      broken=true
      panel.innerHTML='<strong>Çalışma geçmişi okunamadı.</strong> Tarayıcının site verilerine izin verdiğini kontrol et. Mevcut kaydın üzerine yazılmadı. <button data-action="reload">Tekrar dene</button>'
      return
    }
    const n=rows.length, done=n>=6, filled=Math.min(n,6), date=P.due(rows)
    const [note,tone]=P.status(rows)
    const task=done?"Ek tekrar":n===0?"İlk çalışma":title(n)
    const slots=Array.from({length:6},(_,i)=>{
      const state=i<n?"full":i===n?"next":"later"
      const label=title(i)+(i<n?" · "+fmt(rows[i].date):i===n?" · Sıradaki":" · Hedefi gör")
      return `<button data-index="${i}" data-state="${state}" aria-label="${label}" title="${label}" ${state==="next"?'aria-current="step"':""}>${i+1}${i<n?'<small>✓</small>':""}</button>`
    }).join("")
    const when=date?`<span>Sonraki tekrar</span> <b data-tone="${tone}">${note}</b> <time datetime="${date}">${fmt(date)}</time>`:
      done?'<b data-tone="done">Plan tamamlandı</b> İstersen ek tekrar yapabilirsin.':
      n?'<button class="tr-link" data-edit="0">İlk çalışma tarihini ekle</button>':'İlk çalışmanı kaydettiğinde takvimin başlar.'
    panel.innerHTML=`
      <div class="tr-line"><span class="cap">ARALIKLI TEKRAR · ${escape(active.ad.toLocaleUpperCase("tr"))}</span>
        <button class="tr-link" data-action="history">Geçmiş (${n})</button></div>
      <div class="tr-total"><strong>${filled}/6</strong> <span>adım · %${Math.round(100*filled/6)}</span><span>${readable(n)}</span></div>
      <div class="tr-slots" role="group" aria-label="Altı çalışma adımı">${slots}</div>
      <div class="tr-when">${when}</div>
      <div class="tr-task"><div><strong>${task}</strong><div>${P.goal(n)}</div></div>
        <button class="tr-primary" data-action="add">${done?"Ek tekrar kaydet":n===0?"İlk çalışmayı kaydet":n+". tekrarı kaydet"}</button></div>
      <details class="tr-help"><summary>Plan nasıl işliyor?</summary>
        <p>İlk kutu ilk çalışman, sonraki beş kutu tekrarların. Dolu kutuya dokunarak tarihi düzenleyebilir, boş kutulardan sonraki hedefleri inceleyebilirsin. Her seferinde sıradaki kutu açılır.</p>
        <ol>${Array.from({length:6},(_,i)=>`<li><strong>${title(i)}</strong> · ${P.goal(i)}${i<5?' Sonraki aralık '+P.gap(i,'good')+' gün.':''}</li>`).join("")}</ol>
        <p>Aralıklar son çalışma gününden başlar. “Unuttum” ertesi güne, “Zorlandım” yarı süreye, “İyi hatırladım” normal süreye, “Çok kolaydı” 1,5 katına ayarlar. Yarım günler yukarı yuvarlanır. Altıncı çalışmadan sonra hatırlatma isteğe bağlıdır.</p>
        <p>Takvim ve hatırlatmalar bu sayfada görünür. Geçmiş bu tarayıcıya kaydedilir. Site verilerini temizlersen kayıtlar silinir. Bölüm işaretleri ve datas arşivi ayrı tutulur.</p>
      </details>`
  }

  function show(title,body,focus){
    if(!modal.open) opener=document.activeElement
    modal.innerHTML=`<div class="tr-line"><h2 id="tr-title" tabindex="-1">${title}</h2><button aria-label="Kapat" data-action="close">✕</button></div>${body}
      <div id="tr-error" role="alert"></div>`
    if(!modal.open)modal.showModal()
    modal.scrollTop=0
    byId(focus||"tr-title").focus()
  }
  function close(){
    modal.close()
    if(opener?.isConnected) opener.focus()
    else panel.querySelector('[data-action="add"]')?.focus({preventScroll:true})
  }
  function historyView(){
    const list=rows.map((entry,i)=>`<li>
      <div><strong>${title(i)}</strong><div>${fmt(entry.date)}${i?' · '+P.ratings[entry.rating]:''}</div></div>
      <button data-edit="${i}" aria-label="${title(i)} kaydını düzenle">Düzenle</button>
    </li>`).reverse().join("")
    show("Çalışma geçmişi",`<p>${escape(active.ad)} · ${readable(rows.length)}</p>
      ${rows.length?`<ol class="tr-log" reversed>${list}</ol><button class="tr-remove" data-action="undo">Son çalışmayı geri al</button>`:"<p>Henüz kayıt yok.</p>"}
      <p class="tiny">Önceki bir çalışmayı eklemek için kaydederken o günün tarihini seç. Kayıtlar eskiden yeniye eklenir.</p>
      <button class="tr-primary" data-action="add">Çalışma ekle</button>`)
  }
  function askUndo(){
    const n=rows.length
    if(!n)return
    show("Son çalışma geri alınsın mı?",`<p>${title(n-1)} · ${fmt(rows[n-1].date)}</p>
      <p>Bu kayıt silinir ve tekrar planı önceki adıma döner. Bölüm işaretlerin korunur.</p>
      <div class="tr-actions"><button data-action="history">Vazgeç</button><button class="tr-remove" data-action="remove">Geri al</button></div>`)
  }
  function update(next,msg){
    if(broken)return
    try{
      if(localStorage.getItem(key(current))!==snapshot){
        close();refresh();showTip("Geçmiş başka bir sekmede değişti. Güncel kaydı kontrol edip tekrar dene.");return
      }
      localStorage.setItem(key(current),JSON.stringify(P.validate(next)))
    }catch{
      byId("tr-error").textContent="Kaydedilemedi. Tarayıcının depolama iznini ve boş alanını kontrol et."
      return
    }
    refresh()
    close()
    showTip(msg)
  }
  function entryForm(i){
    const old=rows[i], editing=!!old, optional=i>=5, previous=rows[i-1]?.date
    const max=rows[i+1]?.date || P.today()
    const value=old?.date || max
    const choices=Object.entries(P.ratings).map(([v,name])=>`
      <label><input type="radio" name="rating" value="${v}" required ${old?.rating===v?'checked':''}>
      <span>${name}<small>${P.gap(i,v)} gün</small></span></label>`).join("")
    show(title(i)+(editing?" · Düzenle":""),`
      <form id="tr-entry">
        <p>${P.goal(i)}</p>
        <label for="tr-date">Çalışma tarihi</label>
        <input id="tr-date" type="date" value="${value}" min="${previous||'1900-01-01'}" max="${max}" required>
        <div class="tiny" id="tr-limit">${previous?fmt(previous)+" ve sonrası · ":""}En geç ${fmt(max)}</div>
        ${i?`<fieldset><legend>Bu föyü ne kadar iyi hatırladın?</legend>
          <div class="tr-options">${choices}</div></fieldset>`:""}
        ${optional?`<label class="tr-opt"><input type="checkbox" id="tr-remind" ${old?.remind?'checked':''}> Ek tekrar için tarih öner</label>`:""}
        <div id="tr-preview" aria-live="polite"></div>
        <div class="tr-actions"><button type="button" data-action="close">Vazgeç</button>
        <button type="submit" class="tr-primary">Kaydet</button></div>
      </form>`)
    const form=byId("tr-entry"),input=byId("tr-date")
    function draft(){
      return {date:input.value,rating:i?form.elements.rating.value:null,remind:optional&&byId("tr-remind").checked}
    }
    function preview(){
      const e=draft(),p=byId("tr-preview")
      byId("tr-error").textContent=""
      if(!input.validity.valid || !P.valid(e.date)){p.textContent="Belirtilen aralıkta bir tarih seç.";return}
      let txt=""
      if(i && !e.rating)txt="Kaydetmek için bir değerlendirme seç."
      else if(i<rows.length-1)txt="Sıradaki tarih son çalışmana göre hesaplanır."
      else if(optional&&!e.remind)txt="Altı adım tamam. Ek tekrarları istediğin zaman kaydedebilirsin."
      else {
        const d=P.add(e.date,P.gap(i,e.rating))
        txt="Sonraki tekrar · "+fmt(d)+(d<P.today()?" (geçti)":d===P.today()?" (bugün)":"")
      }
      p.textContent=(e.date===previous?"Bu tarihte başka bir kaydın da var. ":"")+txt
    }
    form.oninput=preview
    preview()
    form.onsubmit=event=>{
      event.preventDefault()
      const e=draft()
      if(i&&!e.rating){preview();return}
      try{
        const next=P.saveEntry(rows,i,e)
        update(next,title(i)+(editing?" güncellendi.":" kaydedildi."))
      }catch{byId("tr-error").textContent="Tarihi ve çalışma sırasını kontrol et."}
    }
  }
  function handle(event){
    const b=event.target.closest("button")
    if(!b || (b.type==="submit" && b.form && !b.dataset.action)) return
    if(broken){refresh();return}
    showTip()
    const {index,edit,action}=b.dataset
    if(edit!==undefined)return entryForm(+edit)
    if(index!==undefined){
      const i=+index
      if(i<=rows.length)return entryForm(i)
      return show(title(i),`<p>${P.goal(i)}</p><p>Bu adıma geçmeden önce sıradaki çalışmayı tamamla.</p>
        <button data-action="add" class="tr-primary">Sıradaki çalışmayı kaydet</button>`)
    }
    switch(action){
      case "history": return historyView()
      case "close": return close()
      case "add": return entryForm(rows.length)
      case "undo": return askUndo()
      case "remove": if(rows.length) update(rows.slice(0,-1),"Son çalışma geri alındı.");return
    }
  }
  panel.addEventListener("click",handle)
  modal.addEventListener("click",handle)
  window.addEventListener("storage",e=>{
    if(e.key!==null&&!e.key.startsWith(Site.tekrarOneki))return
    if(e.key!==null&&e.key!==key(current)){sideList();return}
    if(modal.open) close()
    refresh()
    showTip("Çalışma geçmişi diğer sekmeden güncellendi.")
  })
  function checkDate(){
    if(!modal.open && daySeen!==P.today())refresh()
  }
  window.addEventListener("focus",checkDate)
  window.addEventListener("pageshow",event=>{if(event.persisted&&!modal.open)refresh()})
  modal.addEventListener("close",checkDate)
  setInterval(checkDate,60000)
  refresh()
})()
