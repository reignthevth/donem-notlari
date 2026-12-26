const test = require("node:test")
const assert = require("node:assert/strict")
const fs = require("node:fs")
const vm = require("node:vm")
const path = require("node:path")
const source = name => fs.readFileSync(path.join(__dirname,"..",name),"utf8")
const html = source("fub/foy-01/index.html")

function page(records){
  const c=vm.createContext({
    URL, document:{currentScript:{src:"https://example.test/donem-notlari/site/ortak.js"}},
    location:{pathname:"/donem-notlari/fub/foy-01/"},
    localStorage:{getItem:k=>records.get(k)??null,setItem:(k,v)=>records.set(k,v)}
  })
  for(const name of ["dersler.js","site/plan.js","site/ortak.js"])vm.runInContext(source(name),c)
  return vm.runInContext("Site.durum(Site.simdi)",c)
}
test("FUB bölüm işaretleri ve tekrarları yalnızca boş hedeflere kopyalanır",()=>{
  const eski="fub-notlari:tekrar:v1:1", yeni="donem-notlari:tekrar:v1:fub/1"
  const bolum="donem-notlari:bolum:v1:fub/1"
  const records = new Map([[eski,'[{"date":"2026-12-20","rating":null,"remind":false}]'],["fub-foy1-v1","[0,4,8]"]])
  const f=page(records)
  assert.equal(f.id,"fub/1")
  assert.equal(f.due,"2026-12-21")
  assert.equal(records.get(yeni),records.get(eski))
  assert.deepEqual(JSON.parse(records.get(bolum)),["durum","cift-yarik","formuller"])
  records.set(yeni,"[]"); records.set(bolum,"[]")
  assert.equal(page(records).n,0)
  assert.equal(records.get(bolum),"[]")
  assert.equal(records.get("fub-foy1-v1"),"[0,4,8]")
  const broken=new Map([[eski,"{}"],["fub-foy1-v1","[20]"]])
  assert.equal(page(broken).n,0)
  assert.equal(broken.size,2)
})

test("FUB formülleri, türetimleri ve bölüm bağlantıları",()=>{
  const katex=require("../site/katex/katex.min.js")
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length)
  for(const [,id] of html.matchAll(/(?:data-konu="|href="#)([^"]+)"/g))
    assert.ok(ids.includes(id)||id==="tekrar",id)
  assert.equal((html.match(/<details class="fx"/g)||[]).length,31)
  const math=html.replace(/<pre>[^]*?<\/pre>/g,"").matchAll(/\\\[([^]*?)\\\]|\\\(([^]*?)\\\)/g)
  let n=0
  for(const [,block,inline] of math){
    katex.renderToString(block||inline,{displayMode:!!block,throwOnError:true})
    n++
  }
  assert.equal(n,271)
})

test("Sekiz etkileşimli örnek, çift yarık ayarları ve test turu",()=>{
  const roots={}
  for(const [,id,body] of html.matchAll(/<div id="(fub\d+)" class="flow deney">([^]*?)(?=<div class="end"|<p id="not-|<\/section>)/g)){
    const controls={}
    for(const [tag,name] of body.matchAll(/<[^>]*data-f="([^"]+)"[^>]*>/g)){
      controls[name]={value:tag.match(/value="([^"]+)"/)?.[1],setAttribute(k,v){this[k]=v},addEventListener(k,v){this[k]=v}}
    }
    roots[id]={controls,clientWidth:320,querySelector:s=>controls[s.split('"')[1]],addEventListener(k,v){this[k]=v}}
  }
  vm.runInNewContext(source("fub/foy-01/deney.js"),{document:{getElementById:id=>roots[id]}})
  assert.equal(Object.keys(roots).length,9)
  for(const {controls:c,input} of Object.values(roots)){
    if(!c.pic)continue
    input()
    for(const control of Object.values(c))control.click?.()
    assert.ok(c.pic.innerHTML.length>100)
    assert.doesNotMatch(c.pic.innerHTML,/NaN|undefined|Infinity/)
  }
  const yarik=roots.fub72.controls
  yarik.b.click();assert.match(yarik.note.textContent,/2,11 mm/)
  yarik.c.click();assert.match(yarik.note.textContent,/3,4 mm/)
  const q=roots.fub95.controls
  for(let i=1;i<=15;i++){
    assert.ok(q.idx.textContent.startsWith(i+" / 15"))
    q.a0.click();q.next.click()
  }
  assert.equal(q.idx.textContent,"Tur bitti")
  q.next.click();assert.ok(q.idx.textContent.startsWith("1 / "))
  q.all.click();assert.ok(q.idx.textContent.startsWith("1 / 15"))
})
