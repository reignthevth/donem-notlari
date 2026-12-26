// Föy 1’deki etkileşimli örnekler için ortak çizim ve kontrol işlevleri.
;(() => {
function araclar(id) {
const root=document.getElementById(id)
const q=s=>root.querySelector('[data-f="'+s+'"]'),get=s=>Number(q(s).value),set=(s,v)=>q(s).textContent=v,html=(s,v)=>q(s).innerHTML=v,
num=(x,n=2)=>Number(x).toLocaleString('tr-TR',{maximumFractionDigits:n}),sci=(x,n=2)=>{if(x===0)return '0';let [a,b]=x.toExponential(n).split('e');return num(a,n)+' × 10'+String(Number(b)).split('').map(v=>v==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[+v]).join('')},
A='var(--a)',B='var(--b)',C='currentColor',D='var(--line)',M=Math.PI,
line=(x,y,j,k,c=C,w=1,o=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+j+'" y2="'+k+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'"/>',
dot=(x,y,r,c=A,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>',
box=(x,y,w,h,c=A,o=1)=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+h+'" fill="'+c+'" opacity="'+o+'"/>',
txt=(x,y,t,align='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'">'+t+'</text>',
path=(pts,c=A,w=2)=>'<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linejoin="round"/>',
seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),
width=()=>Math.max(240,Math.floor(root.clientWidth || root.getBoundingClientRect().width)-2*(typeof getComputedStyle==="function"?parseFloat(getComputedStyle(root).paddingLeft)||0:0)||600),
paint=(w,h,s)=>{let g=q('pic');g.setAttribute('viewBox','0 0 '+w+' '+h);g.setAttribute('height',h);g.innerHTML=s},
press=(s,v)=>q(s).setAttribute('aria-pressed',String(v)),
bind=(s,fn)=>q(s).addEventListener('click',fn),
live=draw=>{root.addEventListener('input',draw);let prev=width();if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(width()!==prev){prev=width();draw()}}).observe(root);draw()};
return {q,get,set,html,num,sci,A,B,C,D,M,line,dot,box,txt,path,seq,width,paint,press,bind,live}
}

{
const {html,A,B,C,D,M,line,dot,box,txt,path,seq,width,paint,press,bind,live}=araclar("fub3")
let j=4;
const data=[["01 Durum","Zustand","x ve p","Bir topun sonraki konumunu başlangıç durumu ve hareket yasasıyla hesaplarım.","Aynı hazırlıktaki elektronların ölçüm sonuçları ne kadar yayılır?"],["02 A1 · Belirsizlik","Unschärfe","Δx ve Δp","Konum dağılımını daraltınca momentum belirsizliğinin alt sınırı büyür.","Momentum ile dalga boyu nasıl ilişkilidir?"],["03 Dalga boyu","De Broglie","p ve λ","Momentum artınca dalga boyu kısalır.","Peki bir ışık dalgasının dalga boyu fotonun enerjisini nasıl belirler?"],["04 A2 · Foton","Photoeffekt","hf ve Wₐ","Tek bir fotonun enerjisi yeterliyse elektron yüzeyden çıkabilir.","Fotonlar tek tek kaydediliyorsa karanlık saçaklar neden oluşuyor?"],["05 A3 · Girişim","Doppelspalt","Δℓ ve Δφ","İki yolun faz farkı, ışığın nerede güçlendiğini belirler.","Tek bir elektronun iki yoluna karşılık gelen genlikler nasıl toplanır?"],["06 ψ ve ölçüm","Bornsche Regel","ψ ve |ψ|²","Schrödinger denklemi durumu, Born kuralı ölçüm olasılıklarını verir.","Potansiyel kristal boyunca tekrarlanırsa hangi enerjilere izin verilir?"],["07 Bantlar","Festkörper","Bant aralığı","Kristaldeki izinli durumlar bantlar oluşturur.","Başa dön. Elektronun durumunu bilmek bir diyottaki akımı anlamaya nasıl yardım eder?"]];
function draw(){
let w=width(),a=15,b=w-15,c=w/2,y=82,t=data[j],s=txt(a,18,t[1],'start')+txt(b,18,t[2],'end');
const wave=(f,amp,mid)=>path(Array.from({length:181},(_,i)=>[a+(b-a)*i/180,mid+Math.sin(i/90*M*f)*amp(i/180)]),A,2);
if(j===0)s+=line(a,y,b,y,D,1)+seq(9,i=>dot(a+i*(b-a)/8,y,3+i*.65,A,.16+.1*i))+txt(a,122,'t₀','start')+txt(b,122,'t','end');
if(j===1||j===5){let g=u=>Math.exp(-((u-.5)**2)*25);s+=line(a,112,b,112,D)+seq(120,i=>box(a+(b-a)*i/120,112-g(i/120)*70,(b-a)/120+.25,g(i/120)*70,A,.22))+path(Array.from({length:181},(_,i)=>[a+(b-a)*i/180,112-70*g(i/180)]));if(j===5)s+=wave(11,u=>24*g(u),81);else s+=line(c,38,c,122,B,1.5)}
if(j===2)s+=wave(4,()=>17,56)+wave(8,()=>17,106);
if(j===3)s+=box(a,96,b-a,25,C,.11)+seq(8,i=>dot(a+(i+.5)*(b-a)/8,109,4))+path(Array.from({length:101},(_,i)=>[a+(c-a)*i/100,43+48*i/100+Math.sin(i*.32)*7]),B)+seq(7,i=>dot(c+i*(b-c)/8,88-i*8,4,A,.3+.11*i));
if(j===4){s+=seq(7,i=>line(12+i*7,40,12+i*7,124,A,1.3,.6))+line(65,35,65,56,C,3)+line(65,64,65,96,C,3)+line(65,104,65,125,C,3);for(let v of [60,100])s+=seq(10,i=>{let r=(w-105)*(i+1)/10;return path(Array.from({length:31},(_,k)=>[65+r*Math.cos((k-15)*.024),v+(k-15)*1.48*r/(w-105)]),A,1,.6)});s+=seq(90,i=>box(b-17,35+i,17,1.05,A,Math.cos((i-45)*.15)**2))}
if(j===6)s+=box(a,38,b-a,22,A,.35)+box(a,98,b-a,22,B,.35)+txt(c,84,'Bandlücke');
paint(w,138,s);data.forEach((v,i)=>press('n'+i,i===j));html('note','<b>'+t[3]+'</b><br><span class="s">'+t[4]+'</span>')}
data.forEach((v,i)=>bind('n'+i,()=>{j=i;draw()}));live(draw)
}

{
const {get,set,num,A,B,C,D,M,line,dot,box,txt,path,seq,width,paint,live}=araclar("fub18")
function draw(){
let u=get("u"),s=get("s"),w=width(),X=x=>16+(x+6)*(w-32)/12,g=x=>Math.exp(-((x-u)**2)/(2*s*s))/(s*Math.sqrt(2*M)),p=0;
set("uv",num(u)+" nm");set("sv",num(s)+" nm");
for(let i=0;i<1000;i++)p+=.002*g(-1+.002*(i+.5))
let fig=txt(4,17,'ρ · 1/nm','start')+txt(w-4,17,'Konum · nm','end')+line(16,190,w-16,190,D)+seq(5,i=>txt(X(i*2-4),211,i*2-4));
let pts=[];for(let i=0;i<=480;i++){let x=i/40-6,y=190-152*g(x);pts.push([X(x),y]);if(i<480)fig+=box(X(x),y,(w-32)/480+.12,190-y,A,Math.abs(x)<=1?.5:.09)}
fig+=path(pts)+line(X(-1),32,X(-1),190,B,2)+line(X(1),32,X(1),190,B,2)+dot(X(u),190-152*g(u),4,C);
paint(w,222,fig);set('note','−1 ile +1 nm arasında olasılık %'+num(100*p,1)+' · 1000 ölçümde ortalama '+Math.round(1000*p)+' kayıt · Varyans '+num(s*s)+' nm²')
}live(draw)
}

{
const {get,set,num,sci,A,B,C,D,M,line,dot,txt,seq,width,paint,press,bind,live}=araclar("fub32")
let el=false;bind('el',()=>{el=true;draw()});bind('ball',()=>{el=false;draw()});
function draw(){
let m=el?9.109e-31:.5,v=get('v'),dv=10**get('z'),h=6.62607e-34,l=h/(m*v),dx=h/(4*M*m*dv),w=width(),X=n=>22+(w-44)*(n+38)/40;
press("el",el);press("ball",!el);set("vv",num(v)+" m/s");set("zv",sci(dv)+" m/s");
let fig=seq(2,i=>{let y=39+i*61,t=i?dx:l;return txt(5,y-18,(i?"En küçük Δx":"Dalga boyu λ")+" · "+sci(t,3)+" m","start")+line(22,y,w-22,y,D,2)+dot(X(Math.log10(t)),y,6,i?B:A)});
fig+=[-35,-25,-15,-5,0].map((n,i)=>line(X(n),112,X(n),118,C)+txt(X(n),136,['10⁻³⁵','10⁻²⁵','10⁻¹⁵','10⁻⁵','1 m'][i])).join('');
paint(w,144,fig);set('note','Kütle '+(el?'9,109 × 10⁻³¹':'0,5')+' kg · Δp = '+sci(m*dv)+' kg m/s · Logaritmik ölçek')
}live(draw)
}

{
const {set,num,sci,A,C,D,line,dot,txt,seq,width,paint,press,bind,live}=araclar("fub40")
let j=1,vals=[1000,3,400e-9,800e-9,1e-8],labels=['1000 m','3 m','400 nm','800 nm','10 nm'];
function draw(){let l=vals[j],f=3e8/l,E=6.62607015e-34*f,w=width(),x=n=>20+(3-Math.log10(n))*(w-40)/11;
let s=txt(4,17,'Uzun dalga','start')+txt(w-4,17,'Kısa dalga','end')+line(20,50,w-20,50,D,2)+seq(12,i=>line(x(10**(3-i)),46,x(10**(3-i)),54,C))+dot(x(l),50,7,A)+txt(w/2,85,'λ = '+labels[j]+'   ·   f ≈ '+sci(f)+' Hz');
paint(w,95,s);vals.forEach((v,i)=>press('a'+i,i===j));set('note','Tek foton · '+sci(E)+' J ≈ '+(E/1.602e-19<.01?sci(E/1.602176634e-19):num(E/1.602176634e-19))+' eV')
}vals.forEach((v,i)=>bind('a'+i,()=>{j=i;draw()}));live(draw)
}

{
const {q,get,set,html,num,sci,A,B,C,line,box,txt,width,paint,press,bind,live}=araclar("fub48")
let mg=false;bind('k',()=>{mg=false;draw()});bind('mg',()=>{mg=true;q("l").value=302;draw()});
[50,100,302,500,700].forEach(n=>bind('p'+n,()=>{q('l').value=n;draw()}));
function draw(){let w=width(),l=get("l"),a=mg?3.7:2.25,E=1239.841984/l,K=E-a,z=(w-20)/Math.max(E,a),v=Math.sqrt(2*Math.max(K,0)*1.602176634e-19/9.109e-31);
press('k',!mg);press('mg',mg);set('lv',l+' nm');
let s=txt(10,18,'Foton · '+num(E,3)+' eV','start')+box(10,33,w-20,26,C,.08)+box(10,33,Math.min(E,a)*z,26,A,.8)+box(10+a*z,33,Math.max(0,K)*z,26,B,.86)+line(10+a*z,27,10+a*z,66,C,1.5)+txt(10,89,'Çıkış işi '+num(a)+' eV','start')+txt(w-10,w<305?110:89,'λg ≈ '+num(1239.841984/a,1)+' nm','end');
paint(w,w<305?120:103,s);html('note',K<0?'Elektron çıkmaz. Fotonun enerjisi '+num(-K,3)+' eV eksik.':'<b>Kinetik enerji · '+num(K,3)+' eV</b><br>En yüksek hız '+sci(v)+' m/s · Ters gerilim '+num(K,K<.1?4:2)+' V')
}live(draw)
}

{
const {get,set,num,sci,A,dot,txt,seq,width,paint,live}=araclar("fub56")
function draw(){let a=get('a'),l=get('l'),w=width(),E=1.98644586e-16/l,N=a*1e-12/E,cols=Math.floor((w-10)/11),r=Math.ceil(323/cols);
set("av",num(a)+" mm²");set("lv",l+" nm");
paint(w,r*11+32,txt(3,18,'Her nokta ≈ 50 bin foton','start')+seq(Math.round(N/5e4),i=>dot((i%cols)*11+7,34+Math.floor(i/cols)*11,3.8,A,.8)));
set('note',num(N/1e6,3)+' milyon foton · Toplam '+sci(a*1e-12)+' J · Tek foton '+sci(E)+' J')
}live(draw)
}

{
const {q,get,set,num,A,B,C,M,line,dot,box,txt,path,seq,width,paint,bind,live}=araclar("fub72")
function preset(v){q('l').value=v;q('z').value=1;q('d').value=.3;q('n').value=v===510?2:1;draw()}
bind('b',()=>preset(633));bind('c',()=>preset(510));
function draw(){let l=get('l'),d=get('d'),L=get('z'),n=get('n'),dx=l*L/(d*1000),x=dx*n,w=width(),W=w-24,X=u=>12+W*(.5+u/16),y=115;
set('lv',l+' nm');set('dv',num(d)+' mm');set('zv',num(L)+' m');set('nv',num(n));
let s=txt(12,16,'Perde · mm','start')+txt(w-12,16,'Δx ≈ '+num(dx)+' mm','end');
s+=seq(600,i=>box(12+W*i/600,31,W/600+.16,42,A,Math.cos(M*(i/600-.5)*16/dx)**2));
s+=path(Array.from({length:601},(_,i)=>[12+W*i/600,y-35*Math.cos(M*(i/600-.5)*16/dx)**2]),A,1.5);
for(let u of [-8,-4,0,4,8])s+=txt(X(u),136,u,u===8?'end':u===-8?'start':'middle');
let off=dx*W/16;
for(let i=-2;i<=2;i++){if(Math.abs(i*dx)<=7.7)s+=line(X(i*dx),29,X(i*dx),75,C,1,.4)}
if(x<=8)s+=line(X(x),25,X(x),117,B,2.4)+dot(X(x),27,4,B);
if(dx<=3.9){s+=line(X(-2*dx),159,X(2*dx),159,C,1.2)+seq(5,i=>dot(X((i-2)*dx),159,3,C))+txt(w/2,182,'−2  →  +2     ·     '+num(4*dx)+' mm')}
paint(w,dx<=3.9?193:148,s);let k=Math.cos(n*M)**2;
set('note','x ≈ '+num(x,3)+' mm · '+(k<.01?'Karanlık':k>.99?'Aydınlık':'Ara şiddet')+' · Tepe şiddetinin %'+Math.round(k*100)+(x>8?' · Seçili nokta görünüm dışında':''))
}live(draw)
}

{
const {set,num,A,C,M,line,dot,box,txt,seq,width,paint,press,bind,live}=araclar("fub87")
let which=false,points=[];
function fill(n,reset=true){if(reset)points=[];for(let i=0;i<n;i++){let x,r;do{x=Math.random()*2-1;r=Math.exp(-2.2*x*x)*(which?1:Math.cos(M*x*4.5)**2)}while(Math.random()>r);points.push([x,Math.random()])}draw()}
function draw(){let w=width(),s=box(0,0,w,162,C,.045);s+=seq(points.length,i=>dot(3+(w-6)*(1+points[i][0])/2,4+points[i][1]*154,points.length<100?2.3:1.15,A,.72));
s+=txt(w/2,184,'Perde merkezi')+line(w/2,156,w/2,166,C);
paint(w,193,s);press("yes",which);press("no",!which);
set("note",num(points.length,0)+' kayıt · '+(which?'Yollar ayırt edilebiliyor. Girişim kaybolur.':'İki yolun genlikleri girişim yapar.'))}
bind("no",()=>{which=false;fill(points.length)});bind("yes",()=>{which=true;fill(points.length)});bind("few",()=>fill(50));bind("many",()=>fill(5000));bind("more",()=>fill(500,false));fill(50);live(draw)
}

{
const {q,set,width,bind}=araclar("fub95")
let items=[["01","Bir topun x₀ değeri biliniyor. Kütle ve kuvvet yasası verildiğine göre ne eksik?",["Sadece kinetik enerji","İlk momentum","İlk ivme"],1,"Momentum yönü de içerir. Aynı enerjiyle iki zıt yönde hareket edilebilir."],["02 · A1","2, 4, 6 nm eşit olasılıklı. Δx kaç nm?",["1,63","4","2,67"],0,"Ortalama 4, varyans 8/3 nm². Standart sapma için karekök al."],["02 · A1a","Δx yarıya inince Δp için ne söylenebilir?",["Kesinlikle iki katına çıkar","Alt sınırı ikiye katlanır","Yarıya iner"],1,"Δp ≥ ℏ/(2Δx). Eşitsizlik gerçek dağılımı tek başına vermez."],["03 · A1b","Hız belirsizliği değişmeden topun hızı iki katına çıkarsa?",["λ ve Δx alt sınırı yarıya iner","λ değişmez","λ yarıya iner, Δx alt sınırı değişmez"],2,"De Broglie bağıntısında v, belirsizlikte Δv kullanılır."],["04 · A2a–b","800 nm yerine 400 nm seçersen bir fotonun enerjisi ne olur?",["İki katına çıkar","Dört katına çıkar","Yarıya iner"],0,"W = hc/λ. Yaklaşık 1,55 eV yerine 3,10 eV."],["04 · A2c₁","Potasyumda 700 nm ışığın şiddetini iki katına çıkardın. Tek fotonlu olayda ne beklersin?",["Elektronlar iki kat hızlı çıkar","Yine elektron çıkmaz","Hız aynı, akım iki katına çıkar"],1,"1,77 eV, 2,25 eV eşiğinin altında kalır."],["04 · A2c₂","Potasyumda 100 nm’den 50 nm’ye geçince maksimum hız oranı yaklaşık kaç?",["2","1,41","1,49"],2,"Önce çıkış işini çıkar. Hız oranı √(22,55/10,15) olur."],["04 · A2d","Magnezyumda 302 nm ışık için durdurma koşulu hangisi?",["Anot 0,41 V daha düşük","Anot 0,41 V daha yüksek","Anot 3,70 V daha düşük"],0,"4,11 − 3,70 = 0,41 eV. Anotun negatif olması elektronu yavaşlatır."],["04 · A2e","Aynı pozlama ve dalga boyunda 2 mm² film için kaç foton gerekir?",["1,38 milyon","5,54 milyon","11,08 milyon"],1,"Birim alan başına enerji sabitken alan iki katına çıkarsa toplam foton sayısı da iki katına çıkar."],["05 · A3a","Aynı fazda beslenen iki eşit yarıkta yol farkı 3λ/2 ise ne görürsün?",["İkinci maksimum","Merkez maksimumu","Karanlık saçak"],2,"Tek sayıda yarım dalga, zıt faz ve yıkıcı girişim demektir."],["05 · A3b","Yarıklar arası d ikiye katlanırsa 2,11 mm aralık ne olur?",["1,055 mm","4,22 mm","2,11 mm"],0,"Δx ≈ λL/d. d paydada yer alır."],["05 · A3c","−2 ile +2 arası 6,8 mm. Bir saçak aralığı kaç mm?",["3,4","1,7","6,8"],1,"−2, −1, 0, +1, +2 arasında dört aralık var."],["06 · Born","Bir aralıkta konum ölçme olasılığını nasıl bulursun?",["ψ’yi aralıkta integre ederim","Ortadaki |ψ|² değerini alırım","|ψ|²’yi aralıkta integre ederim"],2,"Yoğunluk birim uzunluk başınadır. Olasılık için alanı hesapla."],["06 · Schrödinger","Başlangıç durumu ve Hamilton operatörü biliniyor. Kapalı sistemde ne hesaplanır?",["Gelecekteki ψ","Her elektronun tam yörüngesi","Tek ölçümün kesin sonucu"],0,"Durumun gelişimini Schrödinger, sonuçların olasılıklarını Born kuralı belirler."],["07 · Festkörper","Yarı iletkende elektron değerlik bandından iletim bandına geçti. Ne oluşur?",["Vakuma çıkmış elektron","İletim elektronu ve boşluk","İki boşluk"],1,"Kristal içindeki bant geçişi fotoelektrik yüzey emisyonundan farklıdır."]],pool=items,j=0,bad=[],done=false;
function draw(){let r=pool[j];
set("idx",r?(j+1)+' / '+pool.length+'  ·  '+r[0]:'Tur bitti');
set("count",(j-bad.length)+' doğru');set("question",r?r[1]:bad.length?bad.length+' soruyu tekrar çalışabilirsin.':'Tüm soruları doğru yanıtladın.');
let pc=100*j/pool.length;q("bar").setAttribute("style","width:"+pc+"%");q('pr').setAttribute('aria-valuenow',pc);
q("choices").hidden=!r;for(let i=0;i<3;i++){let b=q("a"+i);b.hidden=!r;b.disabled=false;set("a"+i,r?r[2][i]:'')}
set("note",r?"":Array.from(new Set(bad.map(t=>t[0]))).join("  ·  "));q("next").hidden=!!r||!bad.length;set('next',r?(j===pool.length-1?'Sonucu gör':'Sonraki soru'):'Yanlışları tekrar çöz');done=false}
for(let i=0;i<3;i++)bind('a'+i,()=>{let r=pool[j];if(done||!r)return;done=true;let right=i===r[3];if(!right)bad.push(r);for(let n=0;n<3;n++){q("a"+n).disabled=true;if(n===r[3])set('a'+n,'✓ '+r[2][n]);else if(n===i)set('a'+n,'× '+r[2][n])}
set('count',(j+1-bad.length)+' doğru');set("note",(right?'Doğru. ':'Tekrar bak. ')+r[4]);q("next").hidden=false});
bind("next",()=>{if(j>=pool.length){if(!bad.length)return;pool=bad;bad=[];j=0}else if(done)j++;draw()});bind('all',()=>{pool=items;bad=[];j=0;draw()});draw()
}
})();
