const test=require("node:test")
const assert=require("node:assert/strict")
const P=require("../site/plan.js")
const first=date=>({date,rating:null,remind:false})
const repeat=(date,rating="good",remind=false)=>({date,rating,remind})

test("Tüm föyler boş başlar. Tarihsiz çalışma tekrar günü üretmez",()=>{
  assert.deepEqual(P.read(null),[])
  assert.deepEqual(P.read("[]"),[])
  assert.equal(P.due([first(null)]),null)
  assert.equal(P.status([])[1],"idle")
})
test("İlk öğrenme, beş tekrar ve isteğe bağlı ek çalışmalar",()=>{
  let rows=[first("2026-02-01")]
  for(const n of [1,3,7,14,30]){
    const due=P.due(rows)
    assert.equal(P.day(due)-P.day(rows.at(-1).date),n)
    rows=P.saveEntry(rows,rows.length,repeat(due),"2026-06-01")
  }
  assert.equal(P.due(rows),null)
  assert.equal(P.status(rows)[1],"done")
  rows.push(repeat("2026-06-01","again",true))
  assert.equal(P.due(rows),"2026-06-02")
  assert.equal(P.label(6),"6. tekrar")
  assert.deepEqual(P.read(JSON.stringify(rows)),rows)
})
test("Hatırlama değerlendirmesi ve yuvarlama",()=>{
  assert.deepEqual([1,2,3,4].map(i=>P.gap(i,"again")),[1,1,1,1])
  assert.deepEqual([1,2,3,4].map(i=>P.gap(i,"hard")),[2,4,7,15])
  assert.deepEqual([1,2,3,4].map(i=>P.gap(i,"easy")),[5,11,21,45])
  const rows=[first(null),repeat("2026-12-21")]
  assert.equal(P.due(rows),"2026-12-24")
  assert.equal(P.due(P.saveEntry(rows,1,repeat("2026-12-21","easy"),"2026-12-22")),"2026-12-26")
})
test("Geç, bugün, yarın ve ilerideki takvim günleri",()=>{
  const rows=[first("2026-03-28"),repeat("2026-03-29")]
  for(const [date,tone] of [["2026-03-30","later"],["2026-03-31","soon"],["2026-04-01","now"],["2026-04-02","late"]]){
    assert.equal(P.status(rows,date)[1],tone)
  }
  assert.equal(P.add("2024-02-28",1),"2024-02-29")
  assert.equal(P.add("2026-12-31",1),"2027-01-01")
  assert.equal(P.today(new Date(2026,1,2,0,3)),"2026-02-02")
})
test("Bozuk kayıt, atlanan adım, gelecek tarih ve yanlış sıralama reddedilir",()=>{
  const rows=[first("2026-03-01")],now="2026-03-02"
  for(const date of ["2026-02-30","2026-04-01","2026-02-28","",null])
    assert.throws(()=>P.saveEntry(rows,1,repeat(date),now))
  assert.throws(()=>P.saveEntry(rows,2,repeat(now),now))
  assert.throws(()=>P.saveEntry(rows,1,repeat(now,"?"),now))
  assert.throws(()=>P.read("bad"))
  assert.throws(()=>P.read('[{}]'))
  assert.deepEqual(rows,[first("2026-03-01")])
})
