import {S,save,P,setPhotos,vidPut,vidGet,vidDel} from './store.js';
import {B,toast,ov} from './bus.js';
import {td,addD,dlabel,esc,ico,I,fmt,e1,yt,wkStart,DS} from './util.js';
import {GG} from './data.js';
import {groupOf} from './gen.js';
import {trained,weekDays,prs,maxStreak,heavyWeeks} from './stats.js';
import {line,ring} from './ui.js';
import {figure} from './fig.js';
import {MH,XM,RES,RFN,RINFO,RRK} from './anatdata.js';
const PAL={goğ:'#ff6b6b',omz:'#ff9f43',bic:'#feca57',tri:'#ff7ab8',önk:'#a29bfe',kar:'#48dbfb',yan:'#1dd1a1',bac:'#54a0ff',icb:'#9b6dff',kly:'#00d2d3',kvl:'#8395a7',bal:'#ee5253',kal:'#f368e0',sır:'#10ac84',krk:'#c8d6e5',trp:'#ffbe76',bel:'#badc58',boy:'#dff9fb'};

/* ---------- Isınma / soğuma ---------- */
export const WARM=[['Kol çevirme (öne ve arkaya)','30 sn'],['Omuz ve boyun çevirme','30 sn'],['Kalça çevirme','30 sn'],['Vücut ağırlığı squat','15 tekrar'],['Yerinde diz çekme','30 sn'],['İlk harekete hafif ağırlıkla 1 set','12 tekrar']];
export const COOL=[['Göğüs esnetme (kapı kenarında)','30 sn'],['Omuz çaprazlama','2 × 30 sn'],['Arka kol esnetme','2 × 30 sn'],['Ön uyluk esnetme','2 × 30 sn'],['Arka uyluk esnetme','2 × 30 sn'],['Çocuk pozu (sırt ve bel)','45 sn'],['Derin nefes','5 nefes']];
let cl=[];
export function checkList(title,sub,list,chk,act,fin){
  return `<div class="rest" style="padding-top:12px;text-align:left"><div class="kick">${title}</div><h1 style="margin:6px 0 4px">${sub}</h1>
  <div class="card" style="margin-top:16px">${list.map((x,i)=>`<div class="row" data-a="${act}" data-i="${i}" style="cursor:pointer"><div class="g"><div class="b" style="${chk[i]?'text-decoration:line-through;opacity:.5':''}">${x[0]}</div><div class="xs mu">${x[1]} · <a href="${yt(x[0])}" target="_blank" rel="noopener" onclick="event.stopPropagation()">▶ video</a></div></div><div style="width:28px;height:28px;border-radius:9px;display:grid;place-items:center;${chk[i]?'background:var(--ac);color:var(--on)':'background:var(--s3)'}">${chk[i]?ico(I.check,18):''}</div></div>`).join('')}</div>${fin}</div>`}
export function coolOpen(){cl=COOL.map(()=>false);coolDraw()}
function coolDraw(){ov(checkList('Soğuma','Esnemeler',COOL,cl,'x.cl',`<button class="btn" style="margin-top:6px" data-a="x.close">${ico(I.check,18)} Bitti</button>`))}

/* ---------- Kardio ---------- */
export const CT=[['yur','Yürüyüş',3.5,'🚶'],['kos','Koşu',9,'🏃'],['bis','Bisiklet',7,'🚴'],['elp','Eliptik',5,'🌀'],['kur','Kürek',7,'🚣'],['ip','İp atlama',11,'🪢'],['yuz','Yüzme',7,'🏊'],['hiit','HIIT',9,'🔥']];
const wt=()=>{const s=S();return s.prof.wt||(s.body.length?s.body[s.body.length-1].kg:75)};
const kc=(t,m)=>Math.round((CT.find(x=>x[0]===t)||CT[0])[2]*wt()*m/60);
let cd=null;
export const cardioMin=days=>(S().cardio||[]).filter(c=>days.includes(c.d)).reduce((a,c)=>a+c.min,0);
export function cardioCard(){
  const s=S(),t=td(),L=s.cardio.filter(c=>c.d===t);
  return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:${L.length?4:0}px"><h2 style="margin:0">🏃 Kardio</h2><button class="btn s g" data-a="x.cd">${ico(I.plus,16)} Ekle</button></div>${L.map(c=>{const T=CT.find(x=>x[0]===c.t)||CT[0];return `<div class="row"><div style="font-size:22px">${T[3]}</div><div class="g"><div class="b">${T[1]}</div><div class="xs mu">${c.min} dk${c.km?' · '+c.km+' km':''} · ~${c.kcal} kcal</div></div><button class="x" data-a="x.cdel" data-i="${s.cardio.indexOf(c)}">${ico(I.trash,16)}</button></div>`}).join('')||''}${L.length?'':'<div class="xs mu" style="margin-top:6px">Bugün kardio kaydı yok.</div>'}</div>`}
function cdDraw(){ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><button class="x" data-a="x.close">${ico(I.x,18)}</button><div class="b">Kardio ekle</div><span style="width:36px"></span></div>
 <div class="pills" style="margin-bottom:6px">${CT.map(x=>`<button class="pill ${cd.t===x[0]?'on':''}" data-a="x.cdt" data-t="${x[0]}">${x[3]} ${x[1]}</button>`).join('')}</div>
 <label class="l">Süre</label><div class="step"><button data-a="x.cdm" data-d="-5">${ico(I.minus)}</button><div class="v"><b>${cd.min}</b><span>dakika</span></div><button data-a="x.cdm" data-d="5">${ico(I.plus)}</button></div>
 <label class="l">Mesafe (km, isteğe bağlı)</label><input class="in" id="cdkm" type="text" inputmode="decimal" placeholder="Örn. 3,5">
 <div class="tip">Tahmini yakılan: <b>~${kc(cd.t,cd.min)} kcal</b></div>
 <button class="btn" style="margin-top:18px" data-a="x.cds">Kaydet</button>`)}

/* ---------- Rozetler ---------- */
function totals(){const s=S(),t=trained(),vol=s.log.reduce((a,x)=>a+x.w*x.r,0),wd=Object.keys(s.water||{}).filter(d=>s.water[d]>=s.goals.water).length;
  return{sets:s.log.length,days:t.size,streak:maxStreak(),vol,prs:prs().length,cmin:s.cardio.reduce((a,c)=>a+c.min,0),water:wd,body:s.body.length,photos:P().length,meas:s.meas.length}}
const BD=[
 ['ilk','🚀','İlk adım','İlk setini kaydet','sets',1],['s100','💯','100 set','100 set kaydet','sets',100],['s500','🔥','500 set','500 set kaydet','sets',500],['s1000','🌋','1000 set','1000 set kaydet','sets',1000],
 ['g5','📅','5 gün','Toplam 5 antrenman günü','days',5],['g25','🗓️','25 gün','Toplam 25 antrenman günü','days',25],['g100','🏅','100 gün','Toplam 100 antrenman günü','days',100],
 ['st3','⚡','3 gün seri','Üst üste 3 gün','streak',3],['st7','🔗','7 gün seri','Üst üste 7 gün','streak',7],['st30','👑','30 gün seri','Üst üste 30 gün','streak',30],
 ['v10','🏋️','10 ton','Toplam 10 ton kaldır','vol',1e4],['v100','🦍','100 ton','Toplam 100 ton kaldır','vol',1e5],
 ['pr5','🏆','Rekorcu','5 farklı harekette rekor','prs',5],['k300','🏃','Kardiocu','Toplam 300 dk kardio','cmin',300],['k1000','🚴','Dayanıklı','Toplam 1000 dk kardio','cmin',1000],
 ['su7','💧','Su ustası','Su hedefini 7 gün tamamla','water',7],['kg5','⚖️','Tartı takibi','5 kilo kaydı','body',5],['ft','📸','Karşılaştır','İlk ilerleme fotoğrafını ekle','photos',1],['ol','📏','Ölçü ustası','5 ölçü kaydı','meas',5]];
export const badges=()=>{const T=totals();return BD.map(b=>({id:b[0],ic:b[1],n:b[2],d:b[3],v:Math.min(T[b[4]],b[5]),m:b[5],ok:T[b[4]]>=b[5]}))};
export function newBadges(){const s=S(),out=[];badges().forEach(b=>{if(b.ok&&!s.bdg[b.id]){s.bdg[b.id]=td();out.push(b)}});if(out.length)save();return out}
export function badgeCard(){const L=badges(),n=L.filter(b=>b.ok).length;
  return `<div class="card"><h2>🎖️ Rozetler <span class="mu sm" style="font-weight:400">· ${n}/${L.length}</span></h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${L.map(b=>`<div data-a="x.bd" data-id="${b.id}" style="text-align:center;padding:12px 4px;border-radius:16px;background:var(--s2);${b.ok?'border:1px solid rgba(198,255,58,.35)':'opacity:.45'}"><div style="font-size:28px;${b.ok?'':'filter:grayscale(1)'}">${b.ic}</div><div class="xs b" style="margin-top:4px">${b.n}</div></div>`).join('')}</div></div>`}

/* ---------- Kas haritası ---------- */
const FR={goğ:'<path d="M98 76V118Q78 124 62 108Q58 92 66 84Q82 76 98 76Z"/>',omz:'<ellipse cx="62" cy="80" rx="13" ry="12"/>',bic:'<ellipse cx="50" cy="122" rx="8" ry="21"/>',önk:'<ellipse cx="42" cy="166" rx="7" ry="23"/>',kar:'<rect x="84" y="122" width="14" height="54" rx="6"/>',yan:'<path d="M80 124Q70 140 74 176L82 178V124Z"/>',kly:'<ellipse cx="70" cy="196" rx="7" ry="9"/>',bac:'<path d="M96 200H78Q68 236 74 278H96Z"/>',icb:'<path d="M99 204H94V262H99Z"/>',kvl:'<path d="M76 294H94L90 358H80Z"/>',boy:'<rect x="91" y="56" width="9" height="14" rx="3"/>'};
const BK={trp:'<path d="M98 62V100Q80 96 64 80Q80 68 98 62Z"/>',omz:'<ellipse cx="62" cy="80" rx="13" ry="12"/>',sır:'<path d="M98 102V170Q76 160 68 122Q78 106 98 102Z"/>',krk:'<ellipse cx="82" cy="100" rx="9" ry="10"/>',tri:'<ellipse cx="50" cy="122" rx="8" ry="21"/>',önk:'<ellipse cx="42" cy="166" rx="7" ry="23"/>',bel:'<rect x="86" y="164" width="12" height="22" rx="5"/>',kal:'<ellipse cx="84" cy="206" rx="15" ry="15"/>',bac:'<path d="M96 226H76Q68 252 74 282H96Z"/>',bal:'<path d="M76 294H94L90 350H80Z"/>'};
const BODY='<circle cx="100" cy="34" r="18"/><path d="M100 54L74 58Q62 62 60 78L66 150Q68 185 76 205L100 210Z"/><path d="M60 66Q46 70 44 92L42 128Q42 134 48 134H58Q62 134 62 128L66 94Z"/><path d="M43 136L38 190Q38 196 44 196H52Q57 196 57 190L60 136Z"/><path d="M76 205L100 210L98 290H74Q70 250 76 205Z"/><path d="M74 292H98L94 370H80Z"/>';
let amw='w',rang=0,rsel=null,lastC={},moved=false;
const OLD={gog:'goğ',omz:'omz',bic:'bic',tri:'tri',kar:'kar',qua:'bac',ham:'bac',glu:'kal',cal:'bal',sir:'sır',trp:'trp',bel:'bel',fa:'önk',bo:'boy',ob:'yan',ab:'kly',ic:'icb',tib:'kvl',kc:'krk'};
const VB={f:'5 40 611 625',b:'10 40 568 625'};
const kinfo=k=>{if(XM[k]){const x=XM[k];return[x[0],x[1],x[2],x[3]]}return RES[k]?[RES[k][0],RFN[k],RINFO[k],RRK[k]]:null};
const ang=()=>((rang%360)+360)%360,side=()=>{const a=ang();return a<90||a>=270?'f':'b'};
const disp=()=>{const a=ang();return a<=90?a:a>=270?a-360:a-180};
const isAt=c=>amw==='a'||!Object.keys(c).length;
function svgHtml(c,at){
  const sd=side(),mx=Math.max(1,...Object.values(c));let e='';
  for(const k in MH)MH[k].forEach(a=>{if(a[5]!==sd)return;const g=OLD[k],n=c[g]||0,sl=k===rsel,fill=at?PAL[g]:n?'#c6ff3a':'#000',op=at?(sl?.8:.5):n?(.3+.6*n/mx).toFixed(2):.001;
   e+=`<ellipse data-a="x.rk" data-k="${k}" cx="${a[0]}" cy="${a[1]}" rx="${a[2]}" ry="${a[3]}" ${a[4]?`transform="rotate(${a[4]} ${a[0]} ${a[1]})"`:''} fill="${fill}" fill-opacity="${op}" ${sl?'stroke="#fff" stroke-width="3"':''}/>`});
  return `<svg viewBox="${VB[sd]}" style="display:block;width:100%;height:auto"><image href="img/anat_${sd}.webp" width="${sd==='f'?621:588}" height="${sd==='f'?712:711}"/>${e}</svg>`}
function realInner(c,at){
  const I=rsel&&kinfo(rsel),g=rsel&&OLD[rsel];
  return `<div id="rbox" style="border-radius:16px;overflow:hidden;background:#d9d9de;perspective:900px;touch-action:pan-y;cursor:grab"><div id="rv" style="transform:rotateY(${disp().toFixed(1)}deg);will-change:transform">${svgHtml(c,at)}</div></div><div class="xs mu" style="text-align:center;margin-top:8px">↔ Parmağınla sürükleyip döndür</div>
  ${I?`<div style="padding:12px 0 2px"><b style="font-size:17px;color:var(--ac)">${I[0]}</b> <span class="xs mu">· ${at&&!Object.keys(c).length?'':(c[g]||0)+' set'}</span><div class="sm" style="margin-top:8px;line-height:1.45"><span style="color:var(--ac)">Ne işe yarar:</span> ${I[1]}</div><div class="sm" style="margin-top:6px;line-height:1.45">${I[2]}</div><div class="sm" style="margin-top:6px;line-height:1.45"><span style="color:var(--ac2)">Zorlanırsa:</span> ${I[3]}</div></div>`:'<div class="xs mu" style="text-align:center;padding:6px 0 2px">👆 Bir kasa dokun</div>'}`}
export function anatCard(){
  const s=S(),days=amw==='w'?weekDays():Array.from({length:30},(_,i)=>addD(td(),-i)),c={};
  s.log.filter(x=>days.includes(x.d)&&x.t!=='w').forEach(x=>{const g=groupOf(x.n);if(g)c[g]=(c[g]||0)+1});lastC=c;
  const ks=Object.keys(c).sort((a,b)=>c[b]-c[a]),at=isAt(c);
  const top=ks.length?'En çok: '+ks.slice(0,3).map(k=>(GG[k]?GG[k][0]:k)+' ('+c[k]+')').join(', '):'Henüz set kaydın yok, kaslar renkli gösteriliyor. Set kaydettikçe çalışan kaslar yeşile döner.';
  return `<div class="card"><h2>🫀 Kas haritası</h2><div class="pills" style="margin-bottom:12px"><button class="pill ${amw==='w'&&!at?'on':''}" data-a="x.am" data-v="w">Hafta</button><button class="pill ${amw==='m'?'on':''}" data-a="x.am" data-v="m">30 gün</button><button class="pill ${at?'on':''}" data-a="x.am" data-v="a">Atlas</button></div><div id="rb">${realInner(c,at)}</div><div class="xs mu" style="margin-top:10px;text-align:center">${top}</div></div>`}
// Parmakla döndürme: sürükledikçe kart döner, 90 derecede ön/arka görsel değişir
if(typeof document!=='undefined'){
 let dr=null,raf=0;
 const apply=()=>{const rv=document.getElementById('rv');if(!rv)return;rv.style.transform=`rotateY(${disp().toFixed(1)}deg)`;const sd=rv.dataset.s||'f';if(sd!==side()){rv.dataset.s=side();rsel=null;rv.innerHTML=svgHtml(lastC,isAt(lastC));const rb=document.getElementById('rb');if(rb){const t=rb.querySelector('[style*="padding:12px"]');if(t)t.outerHTML='<div class="xs mu" style="text-align:center;padding:6px 0 2px">👆 Bir kasa dokun</div>'}}};
 document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#rbox');if(!b)return;cancelAnimationFrame(raf);moved=false;dr={x:e.clientX,a:rang};const rv=document.getElementById('rv');if(rv&&!rv.dataset.s)rv.dataset.s=side()});
 document.addEventListener('pointermove',e=>{if(!dr)return;const d=e.clientX-dr.x;if(Math.abs(d)>5)moved=true;if(moved){rang=dr.a+d*.7;apply()}});
 const up=()=>{if(!dr)return;dr=null;if(!moved)return;const t=Math.round(rang/180)*180,a0=rang,t0=performance.now();const st=n=>{const p=Math.min(1,(n-t0)/260);rang=a0+(t-a0)*(1-Math.pow(1-p,3));apply();if(p<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)};
 document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)}

/* ---------- Form videoları ---------- */
let urls=[];const clr=()=>{urls.forEach(u=>URL.revokeObjectURL(u));urls=[]};
function vidList(n){const V=S().vids.filter(v=>v.n===n).slice().reverse();
  return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:${V.length?4:0}px"><h2 style="margin:0">🎥 Form videoları</h2><label class="btn s g" style="margin:0;cursor:pointer">${ico(I.plus,16)} Çek<input type="file" accept="video/*" capture data-i="x.vid" data-n="${esc(n)}" style="display:none"></label></div>${V.map(v=>`<div class="row"><div class="g"><div class="b">${dlabel(v.d)}</div><div class="xs mu">${Math.round(v.sz/1e5)/10} MB</div></div><button class="x" data-a="x.vp" data-id="${v.id}" data-n="${esc(n)}">${ico(I.play,14)}</button><button class="x" data-a="x.vd" data-id="${v.id}" data-n="${esc(n)}">${ico(I.trash,15)}</button></div>`).join('')}${V.length>1?`<button class="btn g s" style="margin-top:10px" data-a="x.vc" data-n="${esc(n)}">Önce / sonra karşılaştır</button>`:''}${!V.length?'<div class="xs mu" style="margin-top:8px">Setini çek, formunu zamanla karşılaştır. Videolar sadece bu telefonda kalır ve yedeğe girmez.</div>':''}</div>`}
const url=async id=>{const b=await vidGet(id);if(!b)return null;const u=URL.createObjectURL(b);urls.push(u);return u};
/* ---------- Hareket geçmişi ---------- */
export function histOpen(n){
  const L=S().log.filter(x=>x.n===n),by={};L.forEach(x=>{(by[x.d]=by[x.d]||[]).push(x)});
  const ds=Object.keys(by).sort(),rows=ds.map(d=>{const a=by[d];return{d,best:Math.max(...a.map(x=>e1(x.w,x.r))),top:a.reduce((m,x)=>x.w>m.w||(x.w===m.w&&x.r>m.r)?x:m,a[0]),vol:a.reduce((q,x)=>q+x.w*x.r,0),n:a.length}});
  const g=GG[groupOf(n)];
  ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="x.close">${ico(I.x,18)}</button><span class="b" style="text-align:center;flex:1;padding:0 8px">${esc(n)}</span><span style="width:36px"></span></div>
  ${figure(n,groupOf(n),120)?`<div style="display:flex;justify-content:center;margin-bottom:12px">${figure(n,groupOf(n),120)}</div>`:''}
  <div class="card"><h2>Tahmini 1RM (kg)</h2>${line(rows.slice(-12).map(r=>[dlabel(r.d),r.best]),'')}</div>
  <div class="card"><h2>Geçmiş antrenmanlar</h2>${rows.slice().reverse().slice(0,15).map(r=>`<div class="row"><div class="g"><div class="b">${dlabel(r.d)}</div><div class="xs mu">${r.n} set · en iyi ${r.top.w} kg × ${r.top.r}</div></div><div class="xs mu">${fmt(r.vol)} kg</div></div>`).join('')}</div>
  ${vidList(n)}
  <a class="btn g" href="${yt(n)}" target="_blank" rel="noopener" style="color:var(--tx)">▶ Videosunu izle</a>`)}

/* ---------- Ölçüler ---------- */
const MP=[['bel','Bel'],['gog','Göğüs'],['kol','Kol'],['kalca','Kalça'],['bac','Bacak'],['omz','Omuz']];
let mp='bel';
export function measCard(){
  const m=S().meas,rows=MP.map(([k,n])=>{const a=m.filter(x=>x.k===k);if(!a.length)return '';const f=a[0].v,l=a[a.length-1].v,d=Math.round((l-f)*10)/10;return `<div class="row"><div class="g b">${n}</div><div class="b">${l} cm</div><div class="xs ${d?'':'mu'}" style="min-width:56px;text-align:right;${d?'color:'+(d>0?'var(--ac2)':'var(--ac3)'):''}">${a.length>1?(d>0?'+':'')+d+' cm':'—'}</div></div>`}).join('');
  return `<div class="card"><h2>📏 Vücut ölçüleri</h2>${rows||'<div class="xs mu" style="margin-bottom:8px">Henüz ölçü yok. Bel, göğüs, kol gibi ölçülerini ekle.</div>'}<div class="pills" style="margin:${rows?12:0}px 0 10px">${MP.map(x=>`<button class="pill ${mp===x[0]?'on':''}" data-a="x.mp" data-k="${x[0]}">${x[1]}</button>`).join('')}</div><div style="display:flex;gap:10px"><input class="in" id="mv" type="text" inputmode="decimal" placeholder="${MP.find(x=>x[0]===mp)[1]} (cm)"><button class="btn s" data-a="x.ma">Ekle</button></div></div>`}

/* ---------- Fotoğraflar ---------- */
export function photoCard(){
  const ph=P();
  return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:${ph.length?12:4}px"><h2 style="margin:0">📸 İlerleme fotoğrafları</h2><label class="btn s g" style="cursor:pointer;margin:0">${ico(I.plus,16)} Ekle<input type="file" accept="image/*" data-i="x.photo" style="display:none"></label></div>${ph.length?`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${ph.slice().reverse().map(p=>`<div data-a="x.pv" data-id="${p.id}" style="aspect-ratio:3/4;border-radius:12px;background:#000 center/cover url(${p.data});position:relative"><span class="xs" style="position:absolute;left:6px;bottom:5px;text-shadow:0 1px 3px #000">${dlabel(p.d)}</span></div>`).join('')}</div>${ph.length>1?`<button class="btn g" style="margin-top:12px" data-a="x.pc">Önce / Sonra karşılaştır</button>`:''}`:'<div class="xs mu">Aynı ışıkta, aynı pozda çekersen fark net görünür. Fotoğraflar sadece bu cihazda kalır.</div>'}</div>`}
const rs=file=>new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const m=900,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.72))};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};im.src=u});

/* ---------- Bugün için yedek uyarısı ---------- */
export function backupBanner(){const s=S(),d=s.lbk?Math.floor((Date.now()-s.lbk)/864e5):999;if(s.log.length<10||d<7)return '';
  return `<div class="card" style="border-color:rgba(255,122,47,.4)"><div class="b">💾 Yedek zamanı</div><div class="xs mu" style="margin:4px 0 12px">${s.lbk?'Son yedek '+d+' gün önce.':'Hiç yedek almadın.'} Telefon sıfırlanırsa veriler kaybolmasın.</div><button class="btn s" data-a="nav.go" data-t="me">Yedek al</button></div>`}

/* ---------- Mini kas figürü (hareket görseli) ---------- */
export function miniAnat(g){
  const one=R=>`<svg viewBox="0 0 200 380" width="52" height="100"><g fill="var(--s3)"><g>${BODY}</g><g transform="translate(200 0) scale(-1 1)">${BODY}</g></g><g fill="var(--ac)">${R[g]||''}</g><g fill="var(--ac)" transform="translate(200 0) scale(-1 1)">${R[g]||''}</g></svg>`;
  if(!FR[g]&&!BK[g])return '';
  return `<div style="display:flex;gap:2px;flex-shrink:0">${FR[g]?one(FR):''}${BK[g]?one(BK):''}</div>`}

/* ---------- Plaka hesabı ---------- */
export function plates(w){const bar=S().goals.bar||20;if(!(w>bar))return null;let r=(w-bar)/2;const out=[];[25,20,15,10,5,2.5,1.25].forEach(p=>{while(r>=p-1e-6){out.push(p);r-=p}});return{bar,out,left:Math.round(r*100)/100}}

/* ---------- Antrenman geçmişi ---------- */
export function historyCard(){
  const s=S(),by={};s.log.filter(x=>x.t!=='w').forEach(x=>(by[x.d]=by[x.d]||[]).push(x));
  const ds=Object.keys(by).sort().reverse().slice(0,8);if(!ds.length)return '';
  return `<div class="card"><h2>🗂️ Antrenman geçmişi</h2>${ds.map(d=>{const a=by[d],v=a.reduce((q,x)=>q+x.w*x.r,0);return `<div class="row" data-a="x.wk" data-d="${d}" style="cursor:pointer"><div class="g"><div class="b">${dlabel(d)}${s.notes[d]?' 📝':''}</div><div class="xs mu">${[...new Set(a.map(x=>x.n))].length} hareket · ${a.length} set${s.dur[d]?' · '+s.dur[d]+' dk':''}</div></div><div class="xs mu">${fmt(v)} kg ›</div></div>`}).join('')}</div>`}
function wkOpen(d){
  const s=S(),a=s.log.filter(x=>x.d===d),names=[...new Set(a.map(x=>x.n))];
  ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="x.close">${ico(I.x,18)}</button><span class="b">${dlabel(d)}</span><span style="width:36px"></span></div>
  ${s.notes[d]?`<div class="tip" style="margin:0 0 12px">📝 ${esc(s.notes[d])}</div>`:''}
  ${names.map(n=>`<div class="card" style="padding:12px 16px"><div class="b" style="margin-bottom:6px">${esc(n)}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${a.filter(x=>x.n===n).map(x=>`<span class="pill" style="${x.t==='w'?'opacity:.55':x.t==='f'?'border:1px solid var(--ac2)':''}">${x.w} kg × ${x.r}${x.t==='w'?' · ısınma':x.t==='f'?' · zor':''}</span>`).join('')}</div></div>`).join('')}`)}

/* ---------- Hafif hafta önerisi ---------- */
export function deloadCard(){const n=heavyWeeks();if(n<5||S().dl===wkStart(td()))return '';
  return `<div class="card" style="border-color:rgba(62,166,255,.4)"><div class="b">😮‍💨 Hafif hafta zamanı</div><div class="xs mu" style="margin:4px 0 12px">${n} haftadır aralıksız çalışıyorsun. Bu hafta ağırlıkları %10-20 azaltıp daha rahat çalışırsan kasların toparlanır ve sonra daha güçlü dönersin.</div><button class="btn s g" data-a="x.dl">Tamam, anladım</button></div>`}

/* ---------- Eylemler ---------- */

export const actions={
 wk(d){wkOpen(d.d)},
 dl(){S().dl=wkStart(td());save();B.render()},
 close(){clr();ov(null);B.render()},
 async vp(d){const u=await url(d.id);if(!u)return toast('Video bulunamadı');ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="x.vb" data-n="${esc(d.n)}">${ico(I.x,18)}</button><span class="b">${esc(d.n)}</span><span style="width:36px"></span></div><video src="${u}" controls playsinline autoplay style="width:100%;border-radius:16px;background:#000"></video>`)},
 vb(d){clr();histOpen(d.n)},
 vd(d){if(!confirm('Video silinsin mi?'))return;vidDel(d.id);S().vids=S().vids.filter(v=>v.id!==d.id);save();histOpen(d.n)},
 async vc(d){const V=S().vids.filter(v=>v.n===d.n).slice(-2),us=await Promise.all(V.map(v=>url(v.id)));if(us.some(u=>!u))return toast('Video bulunamadı');ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="x.vb" data-n="${esc(d.n)}">${ico(I.x,18)}</button><span class="b">Önce / sonra</span><span style="width:36px"></span></div><div style="display:flex;gap:8px">${V.map((v,i)=>`<div style="flex:1"><video src="${us[i]}" controls playsinline muted style="width:100%;border-radius:14px;background:#000"></video><div class="xs mu" style="text-align:center;margin-top:6px">${dlabel(v.d)}</div></div>`).join('')}</div><button class="btn" style="margin-top:16px" data-a="x.vpa">▶ İkisini birlikte oynat</button>`)},
 vpa(){document.querySelectorAll('#ov video').forEach(v=>{v.currentTime=0;v.play()})},
 cl(d){cl[+d.i]=!cl[+d.i];coolDraw()},
 cd(){cd={t:'yur',min:30};cdDraw()},
 cdt(d){cd.t=d.t;cdDraw()},
 cdm(d){cd.min=Math.max(5,Math.min(300,cd.min+ +d.d));cdDraw()},
 cds(){const el=document.getElementById('cdkm'),km=el&&el.value?parseFloat(el.value.replace(',','.')):0;S().cardio.push({d:td(),t:cd.t,min:cd.min,km:km>0?km:0,kcal:kc(cd.t,cd.min)});S().cardio.sort((a,b)=>a.d<b.d?-1:1);save();ov(null);const nb=newBadges();toast(nb.length?'🎖️ Yeni rozet: '+nb[0].n:'Kardio kaydedildi ✓');B.render()},
 cdel(d){S().cardio.splice(+d.i,1);save();B.render()},
 am(d){amw=d.v;B.render()},
 rk(d){if(moved)return;rsel=rsel===d.k?null:d.k;const e=document.getElementById('rb');if(e)e.innerHTML=realInner(lastC,isAt(lastC))},
 hx(d){histOpen(d.n)},
 mp(d){mp=d.k;const v=document.getElementById('mv').value;B.render();const el=document.getElementById('mv');if(el)el.value=v},
 ma(){const v=parseFloat(document.getElementById('mv').value.replace(',','.'));if(!(v>5&&v<300))return toast('Geçerli bir ölçü gir');const m=S().meas,t=td(),i=m.findIndex(x=>x.d===t&&x.k===mp);i>=0?m[i].v=v:m.push({d:t,k:mp,v});m.sort((a,b)=>a.d<b.d?-1:1);save();const nb=newBadges();toast(nb.length?'🎖️ Yeni rozet: '+nb[0].n:'Kaydedildi ✓');B.render()},
 bd(d){const b=badges().find(x=>x.id===d.id);if(!b)return;const dt=S().bdg[b.id];toast(b.ok?b.ic+' '+b.n+(dt?' · '+dlabel(dt):''):b.d+' ('+(b.m>=1000?fmt(b.v)+'/'+fmt(b.m):b.v+'/'+b.m)+')')},
 pv(d){const p=P().find(x=>x.id===d.id);if(!p)return;ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="x.close">${ico(I.x,18)}</button><span class="b">${dlabel(p.d)}</span><button class="x" data-a="x.pd" data-id="${p.id}" style="color:var(--bad)">${ico(I.trash,16)}</button></div><img src="${p.data}" style="width:100%;border-radius:18px;display:block">`)},
 pd(d){if(!confirm('Bu fotoğraf silinsin mi?'))return;setPhotos(P().filter(x=>x.id!==d.id));ov(null);toast('Silindi');B.render()},
 pc(){const a=P();if(a.length<2)return;const f=a[0],l=a[a.length-1];ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="x.close">${ico(I.x,18)}</button><span class="b">Önce / Sonra</span><span style="width:36px"></span></div><div style="display:flex;gap:8px"><div style="flex:1"><img src="${f.data}" style="width:100%;border-radius:14px;display:block"><div class="xs mu" style="text-align:center;margin-top:6px">${dlabel(f.d)}</div></div><div style="flex:1"><img src="${l.data}" style="width:100%;border-radius:14px;display:block"><div class="xs mu" style="text-align:center;margin-top:6px">${dlabel(l.d)}</div></div></div>`)}
};
export const inputs={
 async vid(el){const f=el.files&&el.files[0],n=el.dataset.n;if(!f)return;const id='v'+Date.now();try{await vidPut(id,f)}catch(e){toast('Video kaydedilemedi');el.value='';return}
  const V=S().vids;V.push({id,n,d:td(),sz:f.size});const mine=V.filter(v=>v.n===n);while(mine.length>6){const o=mine.shift();vidDel(o.id);V.splice(V.indexOf(o),1)}save();toast('Form videosu kaydedildi ✓');el.value='';if(document.getElementById('ov').classList.contains('on')&&!document.querySelector('#ov .setp'))histOpen(n)},
 note(el){S().notes[td()]=el.value;save()},
 async photo(el){const f=el.files&&el.files[0];if(!f)return;try{const data=await rs(f);const a=P().slice();a.push({id:'p'+Date.now(),d:td(),data});setPhotos(a);const nb=newBadges();toast(nb.length?'🎖️ Yeni rozet: '+nb[0].n:'Fotoğraf eklendi ✓')}catch(e){toast('Fotoğraf eklenemedi')}el.value='';B.render()}
};
