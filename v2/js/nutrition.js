import {S,save} from './store.js';
import {B,toast,ov} from './bus.js';
import {td,esc,ico,I} from './util.js';
import {FD as FD0,FC as FC0} from './data.js';
import {TR,PRE} from './tr.js';
const FD=TR.concat(FD0),FC=Object.assign({t:'Türk yemekleri'},FC0);
import {ring} from './ui.js';
let q='',cat='',sel=-1,gram=0,cfo=false;
const MEALS=[['k','Kahvaltı'],['o','Öğle'],['a','Akşam'],['s','Atıştırma']];
let meal=(()=>{const h=new Date().getHours();return h<11?'k':h<16?'o':h<21?'a':'s'})();
const ALL=()=>FD.concat(S().cf.map(c=>[c.n,'ozel',c.k,c.p,c.c,c.f,c.g||100]));
const recent=()=>{const F=S().food,seen=new Set(),out=[];Object.keys(F).sort().reverse().forEach(d=>F[d].slice().reverse().forEach(x=>{if(out.length<6&&!seen.has(x.n)){seen.add(x.n);out.push(x)}}));return out};
const fx=(f,g)=>({k:Math.round(f[2]*g/100),p:Math.round(f[3]*g/100*10)/10,c:Math.round(f[4]*g/100*10)/10,f:Math.round(f[5]*g/100*10)/10});
const day=()=>S().food[td()]||[];
const find=nm=>FD.find(f=>f[0]===nm);
const mtItems=it=>it.map(([nm,g])=>{const f=find(nm);if(!f)return null;const v=fx(f,g);return{n:f[0],g,k:v.k,p:v.p,c:v.c,f:v.f}}).filter(Boolean);
let pm='',mt=0;
let menu=null,mseed=0;
function menuGen(){const s=S(),g=s.goals,all=PRE.map(p=>({n:p[0],m:p[1],it:mtItems(p[2])})).concat((s.mt||[]).map(t=>({n:t.n,m:t.m,it:t.items}))),sh={k:.27,o:.33,a:.33,s:.07},out=[];
  ['k','o','a','s'].forEach(m=>{const tk=g.kcal*sh[m],tp=g.prot*sh[m],c=all.filter(x=>x.m===m).map(x=>{const k=x.it.reduce((a,y)=>a+y.k,0)||1,f=Math.max(.7,Math.min(1.4,tk/k)),kk=k*f,pp=x.it.reduce((a,y)=>a+y.p,0)*f;return{x,f,sc:Math.abs(kk-tk)/tk+Math.abs(pp-tp)/Math.max(tp,1)}}).sort((a,b)=>a.sc-b.sc);
    if(!c.length)return;const pick=c[(mseed)%Math.min(3,c.length)];out.push({m,n:pick.x.n,it:pick.x.it.map(y=>{const gg=Math.max(5,Math.round(y.g*pick.f/5)*5),r=gg/y.g;return{n:y.n,g:gg,k:Math.round(y.k*r),p:Math.round(y.p*r*10)/10,c:Math.round(y.c*r*10)/10,f:Math.round(y.f*r*10)/10,m}})})});
  menu=out}
function menuCard(){if(!menu)menuGen();const T=menu.reduce((a,x)=>({k:a.k+x.it.reduce((q,y)=>q+y.k,0),p:a.p+x.it.reduce((q,y)=>q+y.p,0)}),{k:0,p:0});
  return `<div class="card"><h2>✨ Günlük menü önerisi</h2><div class="xs mu" style="margin:-6px 0 10px">Kalori ve protein hedefine göre hazırlandı: ~${Math.round(T.k)} kcal · ${Math.round(T.p)} g protein</div>${menu.map(x=>`<div class="row" style="display:block"><div class="kick" style="color:var(--mu)">${MEALS.find(m=>m[0]===x.m)[1]} · ${x.it.reduce((q,y)=>q+y.k,0)} kcal</div><div class="b" style="margin:2px 0">${esc(x.n)}</div><div class="xs mu">${x.it.map(y=>esc(y.n)+' '+y.g+' g').join(' · ')}</div></div>`).join('')}<div style="display:flex;gap:10px;margin-top:12px"><button class="btn g" data-a="food.mnew">Başka öneri</button><button class="btn" data-a="food.mall">Günlüğe ekle</button></div></div>`}
function preCard(){const s=S(),all=PRE.map((p,i)=>({n:p[0],m:p[1],it:p[2],i,u:0})).concat((s.mt||[]).map((t,i)=>({n:t.n,m:t.m,it:t.items,i,u:1,raw:1}))),sh=all.filter(x=>x.m===meal);
  return `<div class="card"><h2>🍽️ Hazır öğünler</h2><div class="xs mu" style="margin:-6px 0 10px">${MEALS.find(m=>m[0]===meal)[1]} için. Dokununca günlüğe eklenir.</div>${sh.map(x=>{const items=x.raw?x.it:mtItems(x.it),k=items.reduce((a,y)=>a+y.k,0),p=Math.round(items.reduce((a,y)=>a+y.p,0));return `<div class="row"><div class="g" data-a="food.pre" data-u="${x.u}" data-i="${x.i}" style="cursor:pointer"><div class="b">${esc(x.n)}</div><div class="xs mu">${items.length} besin · ${k} kcal · P ${p} g</div></div><button class="btn s g" data-a="food.pre" data-u="${x.u}" data-i="${x.i}">+ Ekle</button>${x.u?`<button class="x" data-a="food.mtd" data-i="${x.i}">${ico(I.x,15)}</button>`:''}</div>`}).join('')}<button class="btn g s" style="margin-top:12px" data-a="food.mts">Bugünkü ${MEALS.find(m=>m[0]===meal)[1].toLowerCase()} öğünümü şablon yap</button></div>`}
export const view=()=>`<div class="top"><h1>Beslenme</h1></div>`+body();
export function waterCard(){const s=S(),t=td(),w=s.water[t]||0,g=s.goals;
  return `<div class="card"><h2>${ico(I.drop,18)} Su</h2><div class="pills">${Array.from({length:g.water},(_,i)=>`<button class="pill ${i<w?'on':''}" style="width:42px;height:42px;justify-content:center;padding:0" data-a="food.water" data-i="${i}">${ico(I.drop,16)}</button>`).join('')}</div><div class="xs mu" style="margin-top:8px">${w} / ${g.water} bardak (≈ ${(w*.25).toFixed(1)} litre)</div></div>`}
export function body(){
  const s=S(),t=td(),L=day(),T=L.reduce((a,x)=>({k:a.k+x.k,p:a.p+x.p,c:a.c+x.c,f:a.f+x.f}),{k:0,p:0,c:0,f:0}),w=s.water[t]||0,g=s.goals;
  let h='';
  h+=`<div class="card"><h2>🔥 Günlük özet</h2><div class="rings">${ring(Math.round(T.k),g.kcal,'var(--ac2)',Math.round(T.k),'/ '+g.kcal+' kcal',96)}${ring(Math.round(T.p),g.prot,'var(--ac)',Math.round(T.p),'/ '+g.prot+' g protein',96)}</div><div class="stats" style="margin:16px 0 0"><div><b>${Math.round(T.c)}</b><span>Karbonhidrat (g)</span></div><div><b>${Math.round(T.f)}</b><span>Yağ (g)</span></div></div></div>`;
  const lp=Math.max(0,Math.round(g.prot-T.p));h+=`<div class="tip" style="margin:-2px 0 12px">${lp?'Protein hedefine <b>'+lp+' g</b> kaldı.':'Protein hedefine ulaştın 💪'}</div>`;
  h+=`<div class="card"><h2>${ico(I.drop,18)} Su</h2><div class="pills">${Array.from({length:g.water},(_,i)=>`<button class="pill ${i<w?'on':''}" style="width:42px;height:42px;justify-content:center;padding:0" data-a="food.water" data-i="${i}">${ico(I.drop,16)}</button>`).join('')}</div><div class="xs mu" style="margin-top:8px">${w} / ${g.water} bardak (≈ ${(w*.25).toFixed(1)} litre)</div></div>`;
  h+=`<div class="card"><h2>Bugün yediklerin</h2>${L.length?MEALS.map(m=>{const a=L.map((x,i)=>({x,i})).filter(o=>(o.x.m||'s')===m[0]);return a.length?`<div class="kick" style="color:var(--mu);margin:10px 0 2px">${m[1]} · ${a.reduce((q,o)=>q+o.x.k,0)} kcal</div>${a.map(o=>`<div class="row"><div class="g"><div class="b">${esc(o.x.n)}</div><div class="xs mu">${o.x.g} g · ${o.x.k} kcal · P ${o.x.p} g</div></div><button class="x" data-a="food.del" data-i="${o.i}">${ico(I.x,16)}</button></div>`).join('')}`:''}).join(''):'<div class="empty sm">Henüz bir şey eklemedin.</div>'}</div>`;
  const rc=recent();
  h+=`<div class="card"><h2>Besin ekle</h2><div class="pills" style="margin-bottom:10px">${MEALS.map(m=>`<button class="pill ${meal===m[0]?'on':''}" data-a="food.meal" data-v="${m[0]}">${m[1]}</button>`).join('')}</div>${rc.length?`<div class="xs mu" style="margin-bottom:6px">Son yediklerin</div><div class="scroll" style="margin-bottom:12px">${rc.map((x,i)=>`<button class="pill" data-a="food.rec" data-i="${i}">+ ${esc(x.n)} · ${x.g} g</button>`).join('')}</div>`:''}<input class="in" id="fq" placeholder="Besin ara…" value="${esc(q)}" data-i="food.q"><div class="scroll" style="margin-top:10px"><button class="pill ${cat?'':'on'}" data-a="food.cat" data-v="">Hepsi</button>${(S().cf.length?['ozel']:[]).concat(Object.keys(FC)).map(k=>`<button class="pill ${cat===k?'on':''}" data-a="food.cat" data-v="${k}">${k==='ozel'?'Benim besinlerim':FC[k]}</button>`).join('')}</div><div id="fl">${list()}</div>
<button class="btn g s" style="margin-top:12px" data-a="food.cfo">${ico(I.plus,16)} Kendi besinini ekle</button>${cfo?`<div style="margin-top:12px"><input class="in" id="cfn" placeholder="Besin adı"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">${[['cfk','Kalori'],['cfp','Protein'],['cfc','Karb.'],['cff','Yağ']].map(x=>`<input class="in" id="${x[0]}" type="text" inputmode="decimal" placeholder="${x[1]} (100 g)">`).join('')}</div><button class="btn" style="margin-top:10px" data-a="food.cfs">Kaydet</button></div>`:''}<div class="xs mu" style="margin-top:10px">Değerler 100 g için yaklaşık değerlerdir; pişirme ve markaya göre değişir.</div></div>`;
  h+=menuCard();
  h+=preCard();
  return h}
export function list(){const a=ALL().map((f,i)=>({f,i})).filter(x=>(!cat||x.f[1]===cat)&&(!q||x.f[0].toLocaleLowerCase('tr').includes(q.toLocaleLowerCase('tr'))));if(!a.length)return '<div class="empty sm">Besin bulunamadı.</div>';
  return a.slice(0,30).map(({f,i})=>{const o=sel===i,g=o?(gram||f[6]):f[6],v=fx(f,g);return `<div class="row" style="display:block"><div style="display:flex;justify-content:space-between;cursor:pointer" data-a="food.sel" data-i="${i}"><b>${esc(f[0])}</b><span class="xs mu">100 g: ${f[2]} kcal · P ${f[3]}</span></div>${o?`<div style="margin-top:10px"><div class="step"><button data-a="food.g" data-d="-10">${ico(I.minus)}</button><div class="v"><b>${g}</b><span>gram</span></div><button data-a="food.g" data-d="10">${ico(I.plus)}</button></div><div class="sm" style="margin:10px 0">${v.k} kcal · Protein ${v.p} g · Karb ${v.c} g · Yağ ${v.f} g</div><button class="btn" data-a="food.add" data-i="${i}">Günlüğe ekle</button></div>`:''}</div>`}).join('')}
export const actions={
 mnew(){mseed++;menuGen();B.render()},
 mall(){if(!menu)return;const t=td(),F=S().food;F[t]=F[t]||[];menu.forEach(x=>x.it.forEach(y=>F[t].push(Object.assign({},y))));save();toast('Menü günlüğe eklendi');B.render()},
 pre(d){const s=S(),t=td(),F=s.food;F[t]=F[t]||[];const it=+d.u?(s.mt[+d.i]||{items:[]}).items:mtItems(PRE[+d.i][2]);it.forEach(x=>F[t].push(Object.assign({},x,{m:meal})));save();toast(it.length+' besin eklendi');B.render()},
 mts(){const L=day().filter(x=>(x.m||'s')===meal);if(!L.length)return toast('Önce bu öğüne besin ekle');const nm=prompt('Şablon adı?',MEALS.find(m=>m[0]===meal)[1]+' şablonum');if(!nm)return;const s=S();s.mt=s.mt||[];s.mt.push({n:nm,m:meal,items:L.map(x=>({n:x.n,g:x.g,k:x.k,p:x.p,c:x.c,f:x.f}))});save();toast('Şablon kaydedildi');B.render()},
 mtd(d){S().mt.splice(+d.i,1);save();B.render()},
 water(d){const t=td(),w=S().water,n=+d.i+1;w[t]=(w[t]||0)===n?n-1:n;save();B.render()},
 del(d){day().splice(+d.i,1);save();B.render()},
 cat(d){cat=d.v;B.render()},
 sel(d){const i=+d.i;sel=sel===i?-1:i;gram=sel>=0?ALL()[sel][6]:0;document.getElementById('fl').innerHTML=list()},
 g(d){gram=Math.max(10,gram+ +d.d);document.getElementById('fl').innerHTML=list()},
 meal(d){meal=d.v;B.render()},
 cfo(){cfo=!cfo;B.render()},
 cfs(){const n=document.getElementById('cfn').value.trim(),v=['cfk','cfp','cfc','cff'].map(i=>parseFloat((document.getElementById(i).value||'0').replace(',','.'))||0);if(!n||!(v[0]>0))return toast('Ad ve kalori gir');S().cf.push({n,k:v[0],p:v[1],c:v[2],f:v[3],g:100});save();cfo=false;cat='ozel';toast('Besin eklendi');B.render()},
 rec(d){const x=recent()[+d.i],t=td(),F=S().food;F[t]=F[t]||[];F[t].push(Object.assign({},x,{m:meal}));save();toast('Eklendi');B.render()},
 add(d){const f=ALL()[+d.i],g=gram||f[6],v=fx(f,g),t=td(),F=S().food;F[t]=F[t]||[];F[t].push({n:f[0],g,k:v.k,p:v.p,c:v.c,f:v.f,m:meal});sel=-1;gram=0;save();toast('Eklendi');B.render()}
};
export const inputs={q(el){q=el.value;document.getElementById('fl').innerHTML=list()}};
