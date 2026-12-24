// Takvim hesabında yerel takvim günleri kullanılır. Yaz saati farkı gün sayısını değiştirmez.
const TekrarPlan = (() => {
  const intervals = [1, 3, 7, 14, 30]
  const ratings = {again:"Unuttum", hard:"Zorlandım", good:"İyi hatırladım", easy:"Çok kolaydı"}
  const goals = [
    "Konuyu öğren. Her kavramı kendi cümlelerinle açıkla.",
    "Übung sorularını çözüme bakmadan yeniden çöz.",
    "Formülleri notlarını kapatarak türet. Sonra ara adımları kontrol et.",
    "Kendini dene bölümünü tamamla ve yanlışlarının nedenini açıkla.",
    "Zorlandığın soruları yeniden çöz. Eksik kalan konulara dön.",
    "Süre tutarak föyün tamamını sınav koşullarında çöz."
  ]
  const pad = x => String(x).padStart(2,"0")
  const today = (now = new Date()) => [now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join("-")
  const day = date => Date.parse(date+"T00:00:00Z")/86400000
  const add = (date,n) => new Date((day(date)+n)*86400000).toISOString().slice(0,10)
  const valid = date => typeof date==="string" && /^\d{4}-\d\d-\d\d$/.test(date) &&
    Number.isFinite(day(date)) && add(date,0)===date
  const label = i => i===0 ? "İlk çalışma" : i+". tekrar"
  const goal = i => goals[i] || "Eksik kaldığın bir konuyu seç ve notlara bakmadan bir soru çöz."
  function gap(i, rating) {
    const n=intervals[Math.min(i,intervals.length-1)]
    if(rating==="again") return 1
    if(rating==="hard") return Math.max(1,Math.round(n/2))
    if(rating==="easy") return Math.round(n*1.5)
    return n
  }
  function due(entries) {
    const i=entries.length-1, e=entries[i]
    if(!e?.date || (i>=5 && !e.remind)) return null
    return add(e.date,gap(i,e.rating))
  }
  function status(entries, now=today()) {
    if(!entries.length) return ["Başlanmadı","idle"]
    const next=due(entries)
    if(!next) return entries.length>=6 ? ["Plan tamamlandı","done"] : ["Tarih ekle","idle"]
    const n=day(next)-day(now)
    if(n<0) return [Math.abs(n)+" gün gecikti","late"]
    if(n===0) return ["Bugün","now"]
    if(n===1) return ["Yarın","soon"]
    return [n+" gün sonra","later"]
  }
  function validate(rows) {
    if(!Array.isArray(rows) || !rows.every((r,i)=>{
      if(!r || typeof r!=="object" || typeof r.remind!=="boolean") return false
      if(i===0 && r.date===null) return r.rating===null
      return valid(r.date) && (!rows[i-1]?.date || rows[i-1].date<=r.date)
        && (i===0 ? r.rating===null : Object.hasOwn(ratings,r.rating))
    })) throw new Error("Geçersiz çalışma geçmişi")
    return rows
  }
  function read(raw) {
    if(raw===null) return []
    return validate(JSON.parse(raw))
  }
  function saveEntry(rows,i,entry,now=today()) {
    if(!Number.isInteger(i) || i<0 || i>rows.length || !valid(entry.date) || entry.date>now)
      throw new Error("Geçersiz tarih veya sıra")
    const updated=rows.slice()
    updated[i]=entry
    return validate(updated)
  }
  return {today,valid,add,day,ratings,label,goal,gap,due,status,read,saveEntry,validate}
})()
if(typeof module!=="undefined" && module.exports) module.exports=TekrarPlan
