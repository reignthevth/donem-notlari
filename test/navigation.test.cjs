const test = require("node:test")
const assert = require("node:assert/strict")
const fs = require("node:fs")
const vm = require("node:vm")
const path = require("node:path")
const root = path.join(__dirname, "..")
const source = name => fs.readFileSync(path.join(root, name), "utf8")
function page(location, script, home=false) {
  const elements = {dersler:{}, sira:{}, marka:{}}
  const c = vm.createContext({
    URL, Intl, Date,
    document:{currentScript:{src:script}, getElementById:id=>elements[id]},
    location:{pathname:location},
    localStorage:{getItem:()=>null},
    window:{addEventListener(){}},
    setInterval(){}
  })
  for(const name of ["dersler.js","site/plan.js","site/ortak.js"]) vm.runInContext(source(name),c)
  if(home) vm.runInContext(source("site/ana.js"),c)
  return {c,elements}
}
test("Ana sayfada iki SuS föyü güncel klasör bağlantılarıyla görünür",()=>{
  const {c,elements}=page("/donem-notlari/","https://example.test/donem-notlari/site/ortak.js?v=1",true)
  const sus=elements.dersler.innerHTML.split("</section>")[0]
  assert.equal((sus.match(/class="foy"/g)||[]).length,2)
  assert.match(sus,/Zeitkontinuierliche Signale/)
  assert.match(sus,/Signalräume/)
  for(const n of ["01","02"]){
    assert.ok(sus.includes("/donem-notlari/sinyaller/foy-"+n+"/?v="))
    assert.ok(!sus.includes("/foy-"+n+"/index.html"))
  }
  assert.ok(elements.marka.href.includes("/donem-notlari/?v="))
  assert.ok(vm.runInContext('Site.katalog.every(f=>f.url.includes("?v="))',c))
})
test("Föy kimlikleri ve tekrar kayıtları klasör ve index.html URL'lerinde korunur",()=>{
  for(const n of [1,2]) for(const suffix of ["/","/index.html"]){
    const {c}=page("/donem-notlari/sinyaller/foy-0"+n+suffix,"https://example.test/donem-notlari/site/ortak.js")
    assert.equal(vm.runInContext("Site.simdi.id",c),"sinyaller/"+n)
    assert.equal(vm.runInContext("Site.tekrarAnahtari(Site.simdi.id)",c),"donem-notlari:tekrar:v1:sinyaller/"+n)
  }
})
test("file:// ile yerelden açma index.html adreslerini korur",()=>{
  const {c}=page("/notlar/index.html","file:///notlar/site/ortak.js",true)
  assert.equal(vm.runInContext("Site.anaSayfa",c),"file:///notlar/index.html")
  assert.equal(vm.runInContext('Site.katalog[0].url',c),"file:///notlar/sinyaller/foy-01/index.html")
})
test("Ana sayfa ve SuS föyleri güncel ders listesi sürümünü yükler",()=>{
  const match=source("dersler.js").match(/const DERSLER_SURUMU = "([^"]+)"/)
  assert.ok(match)
  for(const p of ["index.html","sinyaller/foy-01/index.html","sinyaller/foy-02/index.html","sablon/foy/index.html"]){
    assert.ok(source(p).includes("dersler.js?v="+match[1]),p)
    assert.ok(source(p).includes("site/ortak.js?v="+match[1]),p)
  }
})
test("Dört ders birlikte listelenir ve FUB ana sitedeki föye gider",()=>{
  const {elements}=page("/donem-notlari/","https://example.test/donem-notlari/site/ortak.js",true)
  const html=elements.dersler.innerHTML
  assert.equal((html.match(/class="ders"/g)||[]).length,4)
  for(const id of ["sinyaller","olasilik","matematik-3","fub"])assert.ok(html.includes('id="d-'+id+'"'))
  assert.match(html,/donem-notlari\/fub\/foy-01\/\?v=/)
  assert.match(html,/Klasik fizikten kuantum mekaniğine/)
  assert.doesNotMatch(html,/fub-notlari\//)
})
